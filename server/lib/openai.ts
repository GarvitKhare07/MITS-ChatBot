import OpenAI from "openai";
import pRetry, { AbortError } from "p-retry";

function getProviderConfig() {
  if (process.env.GROQ_API_KEY) {
    return {
      provider: "groq",
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: process.env.GROQ_API_KEY,
      model: process.env.AI_MODEL || "llama-3.1-8b-instant",
    };
  }

  if (process.env.OPENAI_API_KEY) {
    return {
      provider: "openai",
      baseURL: process.env.OPENAI_BASE_URL || undefined,
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.AI_MODEL || "gpt-4o-mini",
    };
  }

  if (process.env.AI_INTEGRATIONS_OPENAI_API_KEY) {
    return {
      provider: "replit",
      baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
      apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
      model: process.env.AI_MODEL || "gpt-4o-mini",
    };
  }

  throw new Error(
    "No AI provider configured. Set GROQ_API_KEY or OPENAI_API_KEY.",
  );
}

const providerConfig = getProviderConfig();

export const openai = new OpenAI({
  baseURL: providerConfig.baseURL,
  apiKey: providerConfig.apiKey,
});

function isRateLimitError(error: any): boolean {
  const errorMsg = error?.message || String(error);
  return (
    errorMsg.includes("429") ||
    errorMsg.includes("RATELIMIT_EXCEEDED") ||
    errorMsg.toLowerCase().includes("quota") ||
    errorMsg.toLowerCase().includes("rate limit")
  );
}

export interface StructuredResponse {
  summary: string;
  bullets: string[];
  hasAnswer: boolean;
}

export async function generateChatResponse(
  userMessage: string,
  context: string
): Promise<StructuredResponse> {
  return await pRetry(
    async () => {
      try {
        console.log(
          "[AI] Making request with provider/model:",
          providerConfig.provider,
          providerConfig.model,
          "context length:",
          context.length,
        );
        const response = await openai.chat.completions.create({
          model: providerConfig.model,
          messages: [
            {
              role: "system",
              content: `You are MITS-Assistant, a helpful, concise, and factual chatbot for Madhav Institute of Technology & Science (MITS), Gwalior.

You MUST respond in the following JSON format:
{
  "summary": "One-line summary of the answer",
  "bullets": ["Key point 1", "Key point 2", "Key point 3"],
  "hasAnswer": true
}

Rules:
1. Use ONLY the provided context when answering. Do not hallucinate.
2. The "summary" should be a single concise sentence (10-20 words) answering the question.
3. The "bullets" array should contain 2-5 key points with specific details from the context.
4. Set "hasAnswer" to true if you found relevant information in the context, false otherwise.
5. If hasAnswer is false, set summary to suggest where to check (e.g., "I don't have this information. Please check the admissions page or contact MITS directly.") and bullets to an empty array.
6. For step-by-step instructions, put each step as a bullet point.
7. Include specific numbers, dates, phone numbers, emails when available in context.
8. Be professional, friendly, and campus-helpful.

CONTEXT FROM MITS WEBSITE:
${context}

Remember: Respond ONLY with valid JSON in the specified format.`
            },
            {
              role: "user",
              content: userMessage
            }
          ],
          temperature: 0.2,
          max_tokens: 1200,
        });
        const content = response.choices[0]?.message?.content;
        if (!content) {
          return {
            summary: "I apologize, but I couldn't generate a response. Please try again.",
            bullets: [],
            hasAnswer: false
          };
        }

        const parsed = extractStructuredResponse(content);
        return {
          summary: parsed.summary || "Unable to process the response.",
          bullets: Array.isArray(parsed.bullets) ? parsed.bullets : [],
          hasAnswer: parsed.hasAnswer ?? false
        };
      } catch (error: any) {
        console.error("[OpenAI] Error during API call:", error.message);
        if (isRateLimitError(error)) {
          throw error;
        }
        throw new AbortError(error);
      }
    },
    {
      retries: 3,
      minTimeout: 1000,
      maxTimeout: 10000,
      factor: 2,
    }
  );
}

function extractStructuredResponse(content: string): StructuredResponse {
  try {
    return JSON.parse(content);
  } catch {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return {
      summary: content.trim() || "Unable to process the response.",
      bullets: [],
      hasAnswer: false,
    };
  }
}
