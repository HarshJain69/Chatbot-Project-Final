import { AIProvider } from './AIProvider.js';
import { OpenAIProvider } from './OpenAIProvider.js';
import { GeminiProvider } from './GeminiProvider.js';

export class ProviderFactory {
  private static providers: Map<string, AIProvider> = new Map();

  static getProvider(provider: 'openai' | 'dialogflow' | 'gemini'): AIProvider {
    // Return cached provider if exists
    if (this.providers.has(provider)) {
      return this.providers.get(provider)!;
    }

    // Create new provider instance
    let providerInstance: AIProvider;

    switch (provider) {
      case 'openai':
        providerInstance = new OpenAIProvider();
        break;
      case 'gemini':
        providerInstance = new GeminiProvider();
        break;
      case 'dialogflow':
        // For now, use Gemini as fallback
        // TODO: Implement DialogflowProvider
        console.warn('Dialogflow not implemented, using Gemini as fallback');
        providerInstance = new GeminiProvider();
        break;
      default:
        throw new Error(`Unknown provider: ${provider}`);
    }

    // Cache the provider
    this.providers.set(provider, providerInstance);
    return providerInstance;
  }

  static clearCache(): void {
    this.providers.clear();
  }
}
