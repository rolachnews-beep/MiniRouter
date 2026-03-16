import { ModelCategory } from './types.js';

export const MODEL_CATEGORIES: ModelCategory[] = [
  {
    name: 'fast',
    models: [
      'openrouter/lightningai/lightning-ai/llama-3.1-8b-instruct',
      'openrouter/meta/llama-3.1-8b-instruct',
      'openrouter/google/gemma-2-9b'
    ],
    keywords: ['kurz', 'einfach', 'zusammenfassung', 'summary', 'quick', 'simple', 'kurzeantwort'],
    useCases: ['simple-qa', 'summarization', 'quick-translation'],
    minTokens: 1,
    maxTokens: 500
  },
  {
    name: 'reasoning',
    models: [
      'openrouter/openai/o4-mini',
      'openrouter/anthropic/claude-3-haiku',
      'openrouter/qwen/qwen-2.5-32b'
    ],
    keywords: ['denke', 'reason', 'analyse', 'analyze', 'logik', 'explain', 'erkläre'],
    useCases: ['reasoning', 'analysis', 'problem-solving']
  },
  {
    name: 'coding',
    models: [
      'openrouter/deepseek/deepseek-coder',
      'openrouter/qwen/qwen-coder-32b',
      'openrouter/meta/codellama-70b'
    ],
    keywords: ['code', 'programm', 'function', 'class', 'implementiere', 'schreibecode', 'debug'],
    useCases: ['code-generation', 'code-review', 'debugging', 'refactoring']
  },
  {
    name: 'instruction',
    models: [
      'openrouter/anthropic/claude-3.5-sonnet',
      'openrouter/openai/gpt-4o',
      'openrouter/google/gemini-pro'
    ],
    keywords: ['anleitung', 'instruction', 'tutorial', 'guide', 'erkläre', 'detailed'],
    useCases: ['instruction-following', 'tutorial', 'detailed-explanation']
  },
  {
    name: 'creative',
    models: [
      'openrouter/anthropic/claude-3.5-sonnet',
      'openrouter/mistralai/mistral-large',
      'openrouter/lykonai/creative'
    ],
    keywords: ['geschichte', 'story', 'gedicht', 'poem', 'kreativ', 'erzähl', 'schreibe'],
    useCases: ['creative-writing', 'storytelling', 'poetry']
  }
];

export const DEFAULT_MODEL = 'openrouter/lightningai/lightning-ai/llama-3.1-8b-instruct';

export function getDefaultCategory(): ModelCategory {
  return MODEL_CATEGORIES[0]; // 'fast'
}

export function getAllModels(): string[] {
  return MODEL_CATEGORIES.flatMap(cat => cat.models);
}