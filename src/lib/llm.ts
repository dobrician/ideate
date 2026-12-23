/**
 * LLM provider abstraction (Anthropic only).
 * Uses direct REST API calls (no SDK dependency).
 * Throttling for 15 min on 429 responses.
 * Token/request rate limiting and cost tracking (fixes #4).
 * Structured pino logging for every LLM call (#46).
 */

import { logger } from "@/lib/logger";
import { getCachedResponse, setCachedResponse } from "@/lib/llm-cache";

const llmLog = logger.child({ module: "llm" });

const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_ENDPOINT = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_VERSION = "2023-06-01";

/** Max AI requests per hour (configurable via env) */
const MAX_REQUESTS_PER_HOUR = parseInt(
  process.env.AI_MAX_REQUESTS_PER_HOUR || "60",
  10
);

/** Max total tokens per hour (configurable via env) */
const MAX_TOKENS_PER_HOUR = parseInt(
  process.env.AI_MAX_TOKENS_PER_HOUR || "100000",
  10
);

interface LLMOptions {
  maxTokens?: number;
}

interface LLMResult {
  text: string | null;
  status?: number;
  error?: unknown;
  tokensUsed: number;
}

/**
 * Cost per 1K tokens (approximate, in USD) — Claude Haiku 5.5, prompts up to
 * 100K tokens (longer prompts are billed at 5x these rates).
 */
const COST_PER_1K: Record<string, { input: number; output: number }> = {
  anthropic: { input: 0.0001, output: 0.0005 },
};

interface UsageWindow {
  requests: number;
  tokens: number;
  costUsd: number;
  windowStart: number;
}

const HOUR_MS = 60 * 60 * 1000;
const throttleUntil: Record<string, number> = {};
const FIFTEEN_MIN_MS = 15 * 60 * 1000;

/** Sliding-window usage tracker (resets every hour) */
const usage: UsageWindow = {
  requests: 0,
  tokens: 0,
  costUsd: 0,
  windowStart: Date.now(),
};

function resetWindowIfStale(): void {
  if (Date.now() - usage.windowStart > HOUR_MS) {
    usage.requests = 0;
    usage.tokens = 0;
    usage.costUsd = 0;
    usage.windowStart = Date.now();
  }
}

function isRateLimited(): boolean {
  resetWindowIfStale();
  return (
    usage.requests >= MAX_REQUESTS_PER_HOUR ||
    usage.tokens >= MAX_TOKENS_PER_HOUR
  );
}

/** Check if any AI API key is configured. */
export function isAiConfigured(): boolean {
  return !!ANTHROPIC_KEY;
}

/** Check if AI requests are currently rate-limited. */
export function isAiRateLimited(): boolean {
  return isRateLimited();
}

function trackUsage(provider: "anthropic", tokensUsed: number): void {
  resetWindowIfStale();
  usage.requests += 1;
  usage.tokens += tokensUsed;
  usage.costUsd += (tokensUsed / 1000) * COST_PER_1K[provider].output;
}

function isThrottled(modelKey: string): boolean {
  const until = throttleUntil[modelKey];
  return typeof until === "number" && until > Date.now();
}

function throttle(modelKey: string): void {
  throttleUntil[modelKey] = Date.now() + FIFTEEN_MIN_MS;
}

/** Retryable statuses (transient errors per Anthropic docs). */
const RETRYABLE_STATUSES = new Set([408, 425, 500, 502, 503, 504, 529]);
const MAX_RETRIES = 2;
const BASE_RETRY_DELAY_MS = 500;

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Call Anthropic Messages API directly via REST.
 * Retries up to MAX_RETRIES times on transient errors (529 overloaded, 5xx, etc.)
 * with exponential backoff.
 */
async function callAnthropic(
  prompt: string,
  opts: LLMOptions
): Promise<LLMResult> {
  if (isThrottled("anthropic")) {
    llmLog.warn({ provider: "anthropic", reason: "throttled" }, "LLM skipped (throttled)");
    return { text: null, status: 429, tokensUsed: 0 };
  }

  // Claude Haiku 5.5 rejects non-default sampling parameters (400), so none are sent.
  // It also thinks by default, which would consume these small max_tokens caps;
  // Haiku 4.5 accepts "disabled" too, so ANTHROPIC_MODEL can be rolled back alone.
  const body = {
    model: ANTHROPIC_MODEL,
    max_tokens: opts.maxTokens ?? 420,
    thinking: { type: "disabled" },
    messages: [{ role: "user", content: prompt }],
  };

  let lastStatus: number | undefined;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const start = Date.now();
    try {
      const response = await fetch(ANTHROPIC_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": ANTHROPIC_KEY!,
          "anthropic-version": ANTHROPIC_VERSION,
        },
        body: JSON.stringify(body),
      });

      const latencyMs = Date.now() - start;

      if (!response.ok) {
        lastStatus = response.status;
        if (response.status === 429) throttle("anthropic");
        const errorBody = await response.text().catch(() => "");
        llmLog.error(
          {
            provider: "anthropic",
            model: ANTHROPIC_MODEL,
            status: response.status,
            latencyMs,
            attempt,
            body: errorBody.slice(0, 500),
          },
          "LLM request failed"
        );

        // Retry on transient errors (especially 529 overloaded)
        if (RETRYABLE_STATUSES.has(response.status) && attempt < MAX_RETRIES) {
          const delay = BASE_RETRY_DELAY_MS * Math.pow(3, attempt);
          await sleep(delay);
          continue;
        }
        return { text: null, status: response.status, tokensUsed: 0 };
      }

      const data = await response.json();
      // Safety classifiers can decline with HTTP 200; any partial text is unusable.
      if (data?.stop_reason === "refusal") {
        llmLog.warn(
          { provider: "anthropic", model: ANTHROPIC_MODEL, latencyMs, category: data.stop_details?.category ?? null },
          "LLM request refused"
        );
        return { text: null, status: response.status, tokensUsed: 0 };
      }
      const text =
        Array.isArray(data?.content)
          ? data.content
              .filter((b: { type?: string }) => b.type === "text")
              .map((b: { text?: string }) => b.text ?? "")
              .join("")
              .trim() || null
          : null;
      const inputTokens = data?.usage?.input_tokens ?? 0;
      const outputTokens = data?.usage?.output_tokens ?? 0;
      const tokensUsed =
        inputTokens + outputTokens || (text ? Math.ceil(text.length / 4) : 0);
      llmLog.info({
        provider: "anthropic", model: ANTHROPIC_MODEL, latencyMs, attempt,
        promptLen: prompt.length, responseLen: text?.length ?? 0,
        stopReason: data?.stop_reason ?? null,
        tokensUsed, costUsd: (tokensUsed / 1000) * COST_PER_1K.anthropic.output,
      }, "LLM request completed");
      return { text, tokensUsed };
    } catch (error) {
      const latencyMs = Date.now() - start;
      llmLog.error({ provider: "anthropic", model: ANTHROPIC_MODEL, latencyMs, attempt, err: error }, "LLM request error");
      if (attempt < MAX_RETRIES) {
        await sleep(BASE_RETRY_DELAY_MS * Math.pow(3, attempt));
        continue;
      }
      return { text: null, error, tokensUsed: 0 };
    }
  }
  return { text: null, status: lastStatus, tokensUsed: 0 };
}

/**
 * Call Anthropic. Throttled on 429 for 15 min.
 * Enforces per-hour rate limits on requests and tokens (fixes #4).
 */
export async function completeWithFallback(
  prompt: string,
  opts: LLMOptions = {}
): Promise<{ text: string | null; modelUsed: string | null }> {
  // Check cache first
  try {
    const cached = await getCachedResponse(prompt);
    if (cached) {
      return { text: cached.response, modelUsed: cached.modelUsed };
    }
  } catch {
    // Cache check failed — proceed without cache
  }

  if (isRateLimited()) {
    llmLog.warn({ requests: usage.requests, tokens: usage.tokens }, "LLM rate limited");
    return { text: null, modelUsed: null };
  }

  if (!ANTHROPIC_KEY) {
    llmLog.error({ provider: "anthropic" }, "LLM provider not configured");
    return { text: null, modelUsed: null };
  }

  const result = await callAnthropic(prompt, opts);
  if (result.text) {
    trackUsage("anthropic", result.tokensUsed);
    // Cache the successful response (fire-and-forget)
    setCachedResponse(prompt, result.text, "anthropic").catch(() => {});
    return { text: result.text, modelUsed: "anthropic" };
  }

  llmLog.error({ provider: "anthropic" }, "LLM request failed");
  return { text: null, modelUsed: null };
}
