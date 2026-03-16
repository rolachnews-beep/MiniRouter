import { router } from './router.js';
import { OpenRouterClient } from './client.js';
import { MiniRouterRequest, MiniRouterResponse, RoutingDecision } from './types.js';

export interface MiniRouterOptions {
  openRouterApiKey: string;
  defaultModel?: string;
  timeoutMs?: number;
}

export class MiniRouter {
  private client: OpenRouterClient;
  private defaultModel?: string;
  
  constructor(options: MiniRouterOptions) {
    this.client = new OpenRouterClient({
      apiKey: options.openRouterApiKey
    });
    this.defaultModel = options.defaultModel;
  }
  
  /**
   * Haupteinstieg: Request senden und automatisch richtig routen
   */
  async complete(request: MiniRouterRequest): Promise<MiniRouterResponse> {
    // 1. Routing-Entscheidung treffen
    const decision = await router.route(request);
    
    // 2. Request an OpenRouter senden
    const response = await this.client.chatCompletion(
      request,
      decision.selectedModel
    );
    
    // 3. Response zurückgeben
    return response;
  }
  
  /**
   * Nur Routing-Entscheidung holen (ohne API-Call)
   */
  async decide(request: MiniRouterRequest): Promise<RoutingDecision> {
    return router.route(request);
  }
  
  /**
   * Health Check
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.client.listModels();
      return true;
    } catch {
      return false;
    }
  }
}

// Export Factory-Funktion für einfache Nutzung
export function createMiniRouter(options: MiniRouterOptions): MiniRouter {
  return new MiniRouter(options);
}

// Export Hauptklassen
export { router } from './router.js';
export { OpenRouterClient } from './client.js';
export * from './types.js';