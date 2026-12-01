/**
 * Google Gemini API Client with Deterministic Caching & Verified Model Cascade
 * Uses active Gemini 3.8/3.6 Flash REST endpoints (per official Gemini API docs),
 * caches responses for repeated inputs (forceRegenerate=false by default),
 * and enforces WP:AISIGNS plain human prose without inventing facts.
 */

import { auditTextForAiTells } from './deAiAuditor';
import { getCachedResult, setCachedResult } from './aiCache';

export const GEMINI_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3-flash-preview'
] as const;

export interface GeminiCallOptions {
  namespace: string;
  cacheKey?: string;
  forceRegenerate?: boolean;
  apiKey?: string;
  model?: string;
  systemInstruction?: string;
  temperature?: number;
  jsonMode?: boolean;
}

export interface GeminiResponse {
  text: string;
  fromCache: boolean;
  isLiveAi: boolean;
  modelUsed: string;
  latencyMs: number;
  error?: string;
}

const DEFAULT_HUMAN_SYSTEM_RULE = [
  'You are an experienced technical career advisor writing clear, factual, human English.',
  'STRICT HONESTY: Use ONLY facts, metrics, companies, and skills explicitly provided in the user prompt. Never invent credentials, metrics, or employment history.',
  'STRICT DE-AI STYLE: Never use generic AI clichés like spearheaded, leveraged, orchestrated, fostered, pivotal, crucial, tapestry, delve, testament, seamless, game-changing, or trailing "-ing" fluff clauses.'
].join(' ');

export async function callGeminiApi(
  prompt: string,
  options: GeminiCallOptions
): Promise<GeminiResponse> {
  const start = performance.now();
  const namespace = options.namespace || 'general';
  const fingerprint = options.cacheKey || `${options.model || 'auto'}::${options.systemInstruction || ''}::${prompt}`;

  // 1. Check Response Cache first unless forceRegenerate is explicitly requested
  if (!options.forceRegenerate) {
    const cached = getCachedResult<{ text: string; modelUsed: string; isLiveAi: boolean }>(
      namespace,
      fingerprint
    );
    if (cached) {
      return {
        text: cached.text,
        fromCache: true,
        isLiveAi: cached.isLiveAi,
        modelUsed: cached.modelUsed,
        latencyMs: Math.round(performance.now() - start)
      };
    }
  }

  const activeKey =
    options.apiKey?.trim() ||
    (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY?.trim() : '');

  const systemText = options.systemInstruction
    ? `${DEFAULT_HUMAN_SYSTEM_RULE}\n\n${options.systemInstruction}`
    : DEFAULT_HUMAN_SYSTEM_RULE;

  // 2. Call Live Gemini REST API when key is configured
  if (activeKey) {
    const candidateModels = options.model
      ? [options.model, ...GEMINI_MODELS.filter((m) => m !== options.model)]
      : [...GEMINI_MODELS];

    let lastError = '';

    for (const modelId of candidateModels) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': activeKey
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemText }] },
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: options.temperature ?? 0.25,
              maxOutputTokens: 2048,
              ...(options.jsonMode ? { responseMimeType: 'application/json' } : {})
            }
          })
        });

        if (response.ok) {
          const data = (await response.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          const outputText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (outputText) {
            setCachedResult(namespace, fingerprint, {
              text: outputText,
              modelUsed: modelId,
              isLiveAi: true
            });
            return {
              text: outputText,
              fromCache: false,
              isLiveAi: true,
              modelUsed: modelId,
              latencyMs: Math.round(performance.now() - start)
            };
          }
        } else {
          const errPayload = await response.json().catch(() => ({}));
          lastError =
            (errPayload as { error?: { message?: string } }).error?.message ||
            `HTTP ${response.status} from ${modelId}`;
          // Auth error fails fast without trying other models
          if (response.status === 400 || response.status === 401 || response.status === 403) {
            break;
          }
        }
      } catch (err) {
        lastError = err instanceof Error ? err.message : 'Network error reaching Gemini API';
      }
    }

    return {
      text: '',
      fromCache: false,
      isLiveAi: false,
      modelUsed: 'error-fallback',
      latencyMs: Math.round(performance.now() - start),
      error: lastError || 'Gemini API request failed.'
    };
  }

  // 3. No API Key: Deterministic local audit/analysis (no fake AI claim)
  const deAiCheck = auditTextForAiTells(prompt);
  const localSummary = `Local Deterministic Engine (No Gemini API key configured): Human score ${deAiCheck.score}%. ${
    deAiCheck.flags.length === 0
      ? 'Zero AI cliches detected.'
      : `Flagged ${deAiCheck.flags.length} phrasing issues.`
  }`;

  return {
    text: localSummary,
    fromCache: false,
    isLiveAi: false,
    modelUsed: 'deterministic-local',
    latencyMs: Math.round(performance.now() - start)
  };
}

export async function testGeminiConnection(
  apiKey: string,
  preferredModel: string = GEMINI_MODELS[0]
): Promise<{ ok: boolean; modelUsed: string; latencyMs: number; message: string }> {
  const start = performance.now();
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    return {
      ok: false,
      modelUsed: preferredModel,
      latencyMs: 0,
      message: 'Please paste a Google Gemini API key from Google AI Studio.'
    };
  }

  const res = await callGeminiApi('Reply with exactly two words: GEMINI READY', {
    namespace: 'health_check',
    forceRegenerate: true,
    apiKey: cleanKey,
    model: preferredModel,
    temperature: 0
  });

  return {
    ok: res.isLiveAi && res.text.length > 0,
    modelUsed: res.modelUsed,
    latencyMs: Math.round(performance.now() - start),
    message: res.isLiveAi
      ? `Connected to ${res.modelUsed} (${res.latencyMs}ms): "${res.text}"`
      : res.error || 'Could not reach Gemini API.'
  };
}
