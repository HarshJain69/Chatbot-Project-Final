import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  AIProvider,
  ChatRequest,
  ChatResponse,
  StreamChunk,
  AIProviderError,
} from './AIProvider.js';
import { config } from '../config/index.js';
import { IMessage } from '../models/Session.js';

export class GeminiProvider implements AIProvider {
  private client: GoogleGenerativeAI;

  constructor(apiKey?: string) {
    this.client = new GoogleGenerativeAI(apiKey || config.googleApiKey);
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const model = this.client.getGenerativeModel({ model: request.model });
      
      const chat = model.startChat({
        history: this.formatHistory(request.messages.slice(0, -1)),
        generationConfig: {
          temperature: request.temperature ?? 0.7,
          maxOutputTokens: request.maxTokens ?? 2000,
        },
      });

      const lastMessage = request.messages[request.messages.length - 1];
      const result = await chat.sendMessage(lastMessage.content);
      const response = result.response;

      // Estimate token usage (Gemini doesn't provide exact counts in free tier)
      const promptTokens = this.countTokens(
        request.messages.map((m) => m.content).join(' ')
      );
      const completionTokens = this.countTokens(response.text());

      return {
        content: response.text(),
        finishReason: 'stop',
        usage: {
          promptTokens,
          completionTokens,
          totalTokens: promptTokens + completionTokens,
        },
        model: request.model,
      };
    } catch (error: any) {
      throw new AIProviderError(
        `Gemini API error: ${error.message}`,
        'gemini',
        undefined,
        error
      );
    }
  }

  async *chatStream(request: ChatRequest): AsyncGenerator<StreamChunk> {
    try {
      const model = this.client.getGenerativeModel({ model: request.model });
      
      const chat = model.startChat({
        history: this.formatHistory(request.messages.slice(0, -1)),
        generationConfig: {
          temperature: request.temperature ?? 0.7,
          maxOutputTokens: request.maxTokens ?? 2000,
        },
      });

      const lastMessage = request.messages[request.messages.length - 1];
      const result = await chat.sendMessageStream(lastMessage.content);

      for await (const chunk of result.stream) {
        const text = chunk.text();
        if (text) {
          yield {
            content: text,
            done: false,
          };
        }
      }

      yield {
        content: '',
        done: true,
      };
    } catch (error: any) {
      throw new AIProviderError(
        `Gemini streaming error: ${error.message}`,
        'gemini',
        undefined,
        error
      );
    }
  }

  countTokens(text: string): number {
    // Rough estimation for Gemini
    return Math.ceil(text.length / 4);
  }

  getModelInfo(model: string) {
    const modelPricing: Record<
      string,
      { maxTokens: number; costPer1kTokens: { prompt: number; completion: number } }
    > = {
      'gemini-2.5-pro': {
        maxTokens: 2097152,
        costPer1kTokens: { prompt: 0.00125, completion: 0.005 },
      },
      'gemini-flash-latest': {
        maxTokens: 1048576,
        costPer1kTokens: { prompt: 0.000075, completion: 0.0003 },
      },
    };

    return modelPricing[model] || modelPricing['gemini-flash-latest'];
  }

  private formatHistory(
    messages: IMessage[]
  ): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
    return messages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));
  }
}
