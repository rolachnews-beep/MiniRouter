# MiniRouter 🧭

> Smarter Request-Router für OpenRouter - entscheidet in Millisekunden welches Model verwendet werden soll

## Features

- ⚡ **Millisekunden-Routing** - Routing-Entscheidung in <10ms
- 🧠 **Intelligente Modell-Auswahl** - Erkennt Prompts und wählt passendes Model
- 🔀 **Mehrere Model-Kategorien** - fast, reasoning, coding, instruction, creative
- 🔧 **Einfache Integration** - TypeScript/Node.js
- 📦 **Klein & Leicht** - Minimaler Overhead

## Installation

```bash
npm install minirouter
```

## Quick Start

```typescript
import { createMiniRouter } from 'minirouter';

const router = createMiniRouter({
  openRouterApiKey: process.env.OPENROUTER_API_KEY!
});

// Automatisch richtig routen
const response = await router.complete({
  prompt: 'Erkläre mir die Quantenphysik'
});

console.log(response.choices[0].message.content);
```

## Konfiguration

### Model-Kategorien

MiniRouter hat 5 Kategorien:

| Kategorie | Modelle | useCase |
|-----------|--------|---------|
| fast | llama-3.1-8b, gemma-2-9b | simple-qa, summarization |
| reasoning | o4-mini, qwen-2.5-32b | analysis, problem-solving |
| coding | deepseek-coder, qwen-coder | code-generation, debugging |
| instruction | claude-3.5-sonnet, gpt-4o | tutorials, explanations |
| creative | mistral-large | storytelling, poetry |

### Eigene Kategorien definieren

```typescript
import { Router } from 'minirouter';

const customRouter = new Router({
  categories: [
    {
      name: 'meine-kategorie',
      models: ['mein/model'],
      keywords: ['keyword1', 'keyword2'],
      useCases: ['my-useCase']
    }
  ]
});
```

## API

### `createMiniRouter(options)`

Erstellt eine MiniRouter Instanz.

**Options:**
- `openRouterApiKey` - OpenRouter API Key (required)
- `defaultModel` - Fallback Model (optional)
- `timeoutMs` - Routing Timeout (default: 10ms)

### `router.complete(request)`

Sendet Request und routet automatisch.

**Request:**
```typescript
interface MiniRouterRequest {
  prompt: string;
  model?: string;        // Optional - wenn nicht gesetzt, router entscheidet
  max_tokens?: number;
  temperature?: number;
  stream?: boolean;
}
```

### `router.decide(request)`

Nur Routing-Entscheidung holen (ohne API-Call).

### `router.healthCheck()`

Prüft ob OpenRouter erreichbar ist.

## Lizenz

MIT