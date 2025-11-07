import OpenAI from 'openai';
import {
  AIProvider,
  ChatRequest,
  ChatResponse,
  StreamChunk,
  AIProviderError,
} from './AIProvider.js';
import { config } from '../config/index.js';
import { IMessage } from '../models/Session.js';

export class OpenAIProvider implements AIProvider {
  private client: OpenAI;

  constructor(apiKey?: string) {
    this.client = new OpenAI({
      apiKey: apiKey || config.openaiApiKey,
    });
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    try {
      const messages = this.formatMessages(request.messages);

      const completion = await this.client.chat.completions.create({
        model: request.model,
        messages,
        temperature: request.temperature ?? 0.7,
        max_tokens: request.maxTokens ?? 2000,
        stream: false,
      });

      const choice = completion.choices[0];
      if (!choice || !choice.message) {
        throw new Error('No response from OpenAI');
      }

      return {
        content: choice.message.content || '',
        finishReason: this.mapFinishReason(choice.finish_reason),
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0,
        },
        model: completion.model,
      };
    } catch (error: any) {
      throw new AIProviderError(
        `OpenAI API error: ${error.message}`,
        'openai',
        error.status,
        error
      );
    }
  }

  async *chatStream(request: ChatRequest): AsyncGenerator<StreamChunk> {
    try {
      const messages = this.formatMessages(request.messages);

      const stream = await this.client.chat.completions.create({
        model: request.model,
        messages,
        temperature: request.temperature ?? 0.7,
        max_tokens: request.maxTokens ?? 2000,
        stream: true,
      });

      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content;
        if (delta) {
          yield {
            content: delta,
            done: false,
          };
        }

        if (chunk.choices[0]?.finish_reason) {
          yield {
            content: '',
            done: true,
          };
        }
      }
    } catch (error: any) {
      throw new AIProviderError(
        `OpenAI streaming error: ${error.message}`,
        'openai',
        error.status,
        error
      );
    }
  }

  countTokens(text: string): number {
    // Rough estimation: ~4 characters per token for English text
    // For production, use tiktoken library for accurate counting
    return Math.ceil(text.length / 4);
  }

  getModelInfo(model: string) {
    const modelPricing: Record<string, { maxTokens: number; costPer1kTokens: { prompt: number; completion: number } }> = {
      'gpt-4o': {
        maxTokens: 128000,
        costPer1kTokens: { prompt: 0.005, completion: 0.015 },
      },
      'gpt-3.5-turbo': {
        maxTokens: 16385,
        costPer1kTokens: { prompt: 0.0015, completion: 0.002 },
      },
    };

    return modelPricing[model] || modelPricing['gpt-3.5-turbo'];
  }

  private formatMessages(
    messages: IMessage[]
  ): Array<{ role: 'user' | 'assistant' | 'system'; content: string }> {
    return messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));
  }

  private mapFinishReason(
    reason: string | null | undefined
  ): 'stop' | 'length' | 'content_filter' | 'error' {
    switch (reason) {
      case 'stop':
        return 'stop';
      case 'length':
        return 'length';
      case 'content_filter':
        return 'content_filter';
      default:
        return 'error';
    }
  }
}
