import { MiniRouterRequest, MiniRouterResponse } from './types.js';

export interface OpenRouterConfig {
  apiKey: string;
  baseUrl?: string;
}

export class OpenRouterClient {
  private apiKey: string;
  private baseUrl: string;
  
  constructor(config: OpenRouterConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || 'https://openrouter.ai/api/v1';
  }
  
  /**
   * Führe einen Chat-Completion Request aus
   */
  async chatCompletion(
    request: MiniRouterRequest,
    targetModel: string
  ): Promise<MiniRouterResponse> {
    const url = `${this.baseUrl}/chat/completions`;
    
    const body = {
      model: targetModel,
      messages: [{ role: 'user', content: request.prompt }],
      max_tokens: request.max_tokens || 1024,
      temperature: request.temperature || 0.7,
      stream: request.stream || false
    };
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        'HTTP-Referer': 'https://minirouter.dev',
        'X-Title': 'MiniRouter'
      },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(`OpenRouter API Error: ${response.status} - ${error}`);
    }
    
    return response.json() as Promise<MiniRouterResponse>;
  }
  
  /**
   * Hole verfügbare Models
   */
  async listModels(): Promise<{ data: Array<{ id: string; name: string }> }> {
    const response = await fetch(`${this.baseUrl}/models`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });
    
    return response.json();
  }
}