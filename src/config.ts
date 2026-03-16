import { RouterConfig } from './types.js';
import { MODEL_CATEGORIES } from './models.js';

export interface MiniRouterConfig {
  openRouterApiKey: string;
  routing: RouterConfig;
  server?: {
    port: number;
    host: string;
  };
}

export const defaultConfig: MiniRouterConfig = {
  openRouterApiKey: process.env.OPENROUTER_API_KEY || '',
  routing: {
    defaultModel: undefined,
    modelCategories: MODEL_CATEGORIES,
    routingMode: 'heuristic',
    timeoutMs: 10 // Millisekunden für Routing-Entscheidung
  },
  server: {
    port: parseInt(process.env.PORT || '3000'),
    host: process.env.HOST || '0.0.0.0'
  }
};

export function loadConfig(): MiniRouterConfig {
  // Lade aus Umgebungsvariablen
  return {
    openRouterApiKey: process.env.OPENROUTER_API_KEY || defaultConfig.openRouterApiKey,
    routing: {
      ...defaultConfig.routing,
      defaultModel: process.env.DEFAULT_MODEL || defaultConfig.routing.defaultModel,
      timeoutMs: parseInt(process.env.ROUTER_TIMEOUT_MS || String(defaultConfig.routing.timeoutMs))
    },
    server: {
      port: parseInt(process.env.PORT || String(defaultConfig.server!.port)),
      host: process.env.HOST || defaultConfig.server!.host
    }
  };
}