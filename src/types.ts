// Request Types
export interface MiniRouterRequest {
  prompt: string;
  model?: string; // Optional - wenn nicht gesetzt, router entscheidet
  max_tokens?: number;
  temperature?: number;
  stream?: boolean;
  metadata?: Record<string, unknown>;
}

export interface RouterConfig {
  defaultModel?: string;
  modelCategories: ModelCategory[];
  routingMode: 'heuristic' | 'ml' | 'hybrid';
  timeoutMs: number;
}

export interface ModelCategory {
  name: string;
  models: string[];
  keywords: string[];
  minTokens?: number;
  maxTokens?: number;
  useCases: string[];
}

// Response Types
export interface MiniRouterResponse {
  id: string;
  object: 'chat.completion';
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: 'assistant';
      content: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Routing Decision
export interface RoutingDecision {
  selectedModel: string;
  category: string;
  confidence: number;
  reasoning: string;
  latencyMs: number;
}

// Internal
export interface RoutingContext {
  prompt: string;
  charCount: number;
  wordCount: number;
  detectedLanguage?: string;
  detectedTask?: string;
}