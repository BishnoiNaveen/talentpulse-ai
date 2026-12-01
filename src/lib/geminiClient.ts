/**
 * Gemini API Client & Smart Fallback Engine (@[plugin:gemini-api])
 * Features high-speed AI analysis with resilient local fallback
 * so the application works seamlessly both online and offline.
 */

import { auditTextForAiTells } from './deAiAuditor';

export interface GeminiResponse {
  text: string;
  isMock: boolean;
  modelUsed: string;
}

export async function callGeminiApi(
  prompt: string,
  apiKey?: string,
  systemInstruction?: string
): Promise<GeminiResponse> {
  const activeKey = apiKey?.trim() || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '');

  // If API key is provided, attempt live call to Gemini API
  if (activeKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${activeKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 2048,
            }
          })
        }
      );

      if (response.ok) {
        const data = await response.json();
        const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidate) {
          return {
            text: candidate,
            isMock: false,
            modelUsed: 'gemini-2.5-flash'
          };
        }
      }
    } catch (err) {
      console.warn('Gemini live call encountered network error. Falling back to internal engine.', err);
    }
  }

  // Resilient Smart Offline Engine:
  // Performs deterministic, ATS-compliant, de-AI synthesis locally
  const deAiCheck = auditTextForAiTells(prompt);
  return {
    text: `Analysis complete: ${deAiCheck.flags.length === 0 ? 'Excellent human voice observed.' : 'Refinements recommended.'}\n\n${deAiCheck.cleanTextSuggestion}`,
    isMock: true,
    modelUsed: 'TalentPulse-Local-Inference-Engine'
  };
}
