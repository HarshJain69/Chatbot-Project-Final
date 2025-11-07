import express, { Response } from 'express';
import { body } from 'express-validator';
import { AuthRequest, authenticate } from '../middleware/auth.js';
import { validate, contentFilter } from '../middleware/validation.js';
import { Session, IMessage } from '../models/Session.js';
import { User } from '../models/User.js';
import { ProviderFactory } from '../services/ProviderFactory.js';
import { config } from '../config/index.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// POST /api/chat - Send message and stream response
router.post(
  '/chat',
  authenticate,
  [
    body('message').isString().trim().isLength({ min: 1, max: 10000 }),
    body('sessionId').optional().isString(),
    body('provider').isIn(['openai', 'dialogflow', 'gemini']),
    body('model').isString(),
    body('temperature').optional().isFloat({ min: 0, max: 2 }),
    body('systemPrompt').optional().isString(),
  ],
  validate,
  contentFilter,
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { message, sessionId, provider, model, temperature, systemPrompt } = req.body;
      const userId = req.user!.id;

      // Check user token limits
      const user = await User.findById(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      // Reset daily token count if needed
      const now = new Date();
      const lastReset = new Date(user.lastTokenReset);
      if (now.getTime() - lastReset.getTime() > 24 * 60 * 60 * 1000) {
        user.tokenUsageDaily = 0;
        user.lastTokenReset = now;
        await user.save();
      }

      if (user.tokenUsageDaily >= config.maxTokensPerUserDaily) {
        res.status(429).json({ 
          error: 'Daily token limit exceeded',
          dailyLimit: config.maxTokensPerUserDaily,
          usage: user.tokenUsageDaily
        });
        return;
      }

      // Get or create session
      let session = sessionId
        ? await Session.findOne({ sessionId, userId, isActive: true })
        : null;

      if (!session) {
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + config.sessionTTLHours);

        session = new Session({
          userId,
          sessionId: sessionId || uuidv4(),
          provider,
          model,
          messages: [],
          metadata: {
            totalTokens: 0,
            totalCost: 0,
            messageCount: 0,
          },
          systemPrompt,
          temperature: temperature ?? 0.7,
          isActive: true,
          lastActivity: new Date(),
          expiresAt,
        });
      }

      // Add user message
      const userMessage: IMessage = {
        role: 'user',
        content: message,
        timestamp: new Date(),
      };

      session.messages.push(userMessage);
      session.lastActivity = new Date();
      
      // Keep context manageable
      if (session.messages.length > config.maxContextMessages) {
        session.messages = session.messages.slice(-config.maxContextMessages);
      }

      await session.save();

      // Setup SSE
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no'); // Disable nginx buffering

      // Send session ID first
      res.write(`data: ${JSON.stringify({ type: 'session', sessionId: session.sessionId })}\n\n`);

      try {
        const aiProvider = ProviderFactory.getProvider(provider);
        let fullResponse = '';

        // Stream the response
        for await (const chunk of aiProvider.chatStream({
          messages: session.messages,
          model,
          temperature: session.temperature,
          maxTokens: config.maxTokensPerRequest,
        })) {
          if (!chunk.done) {
            fullResponse += chunk.content;
            res.write(`data: ${JSON.stringify({ type: 'chunk', content: chunk.content })}\n\n`);
          }
        }

        // Calculate tokens and cost
        const promptTokens = aiProvider.countTokens(
          session.messages.map((m) => m.content).join(' ')
        );
        const completionTokens = aiProvider.countTokens(fullResponse);
        const totalTokens = promptTokens + completionTokens;

        const modelInfo = aiProvider.getModelInfo(model);
        const cost =
          (promptTokens / 1000) * modelInfo.costPer1kTokens.prompt +
          (completionTokens / 1000) * modelInfo.costPer1kTokens.completion;

        // Save assistant message
        const assistantMessage: IMessage = {
          role: 'assistant',
          content: fullResponse,
          timestamp: new Date(),
          tokenCount: completionTokens,
          model,
        };

        session.messages.push(assistantMessage);
        session.metadata.totalTokens += totalTokens;
        session.metadata.totalCost += cost;
        session.metadata.messageCount += 2;

        await session.save();

        // Update user token usage
        user.tokenUsageDaily += totalTokens;
        user.tokenUsageTotal += totalTokens;
        await user.save();

        // Send completion event
        res.write(
          `data: ${JSON.stringify({
            type: 'done',
            usage: {
              promptTokens,
              completionTokens,
              totalTokens,
              cost: cost.toFixed(4),
            },
          })}\n\n`
        );

        res.end();
      } catch (error: any) {
        console.error('AI Provider Error:', error);
        res.write(
          `data: ${JSON.stringify({
            type: 'error',
            error: error.message || 'AI provider error',
          })}\n\n`
        );
        res.end();
      }
    } catch (error: any) {
      console.error('Chat endpoint error:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Internal server error' });
      } else {
        res.write(
          `data: ${JSON.stringify({
            type: 'error',
            error: 'Internal server error',
          })}\n\n`
        );
        res.end();
      }
    }
  }
);

// GET /api/sessions - Get user sessions
router.get('/sessions', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    
    const sessions = await Session.find({ userId, isActive: true })
      .sort({ lastActivity: -1 })
      .select('sessionId provider model metadata lastActivity createdAt')
      .limit(50);

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

// GET /api/sessions/:sessionId - Get session messages
router.get('/sessions/:sessionId', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { sessionId } = req.params;
    const userId = req.user!.id;

    const session = await Session.findOne({ sessionId, userId });

    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }

    res.json({ session });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch session' });
  }
});

// DELETE /api/sessions/:sessionId - Clear session
router.delete('/sessions/:sessionId', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { sessionId } = req.params;
    const userId = req.user!.id;

    const session = await Session.findOne({ sessionId, userId });

    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }

    session.isActive = false;
    session.messages = [];
    await session.save();

    res.json({ message: 'Session cleared' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to clear session' });
  }
});

// POST /api/sessions/:sessionId/summarize - Summarize session
router.post('/sessions/:sessionId/summarize', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { sessionId } = req.params;
    const userId = req.user!.id;

    const session = await Session.findOne({ sessionId, userId, isActive: true });

    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }

    const aiProvider = ProviderFactory.getProvider(session.provider);
    
    const summaryPrompt: IMessage = {
      role: 'user',
      content: 'Please provide a concise summary of our conversation so far.',
      timestamp: new Date(),
    };

    const response = await aiProvider.chat({
      messages: [...session.messages, summaryPrompt],
      model: session.model,
      temperature: 0.3,
      maxTokens: 500,
    });

    res.json({ summary: response.content });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

export default router;
