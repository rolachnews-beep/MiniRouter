import { describe, it, expect } from 'vitest';
import { router } from '../src/router.js';
import { MiniRouterRequest } from '../src/types.js';

describe('Router', () => {
  it('sollte explicit model direkt durchleiten', async () => {
    const request: MiniRouterRequest = {
      prompt: 'Hallo',
      model: 'openrouter/test/model'
    };
    
    const decision = await router.route(request);
    
    expect(decision.selectedModel).toBe('openrouter/test/model');
    expect(decision.confidence).toBe(1.0);
  });
  
  it('sollte kurze Prompts zu fast Model routen', async () => {
    const request: MiniRouterRequest = {
      prompt: 'Hallo, wie gehts?'
    };
    
    const decision = await router.route(request);
    
    expect(decision.selectedModel).toBeDefined();
    expect(decision.latencyMs).toBeLessThan(10);
  });
  
  it('sollte coding Keywords erkennen', async () => {
    const request: MiniRouterRequest = {
      prompt: 'Schreibe eine function die addiert'
    };
    
    const decision = await router.route(request);
    
    expect(decision.category).toBe('coding');
  });
  
  it('sollte reasoning Keywords erkennen', async () => {
    const request: MiniRouterRequest = {
      prompt: 'Erkläre mir die Logik dahinter'
    };
    
    const decision = await router.route(request);
    
    expect(decision.category).toBe('reasoning');
  });
});