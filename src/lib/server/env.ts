import { z } from "zod";

const envSchema = z.object({
    GEMINI_API_KEY: z.string().min(1, "GEMINI_API_KEY is required"),
    GEMINI_MODEL: z.string().min(1, "GEMINI_MODEL is required"),
    GEMINI_FALLBACK_MODELS: z.string().optional().default(""),
});

export type ServerEnv = {
    geminiApiKey: string;
    geminiModel: string;
    geminiFallbackModels: string[];
};

export function parseServerEnv(
    source: Record<string, string | undefined> = process.env,
): ServerEnv {
    const parsed = envSchema.parse(source);
    const fallbackModels = parsed.GEMINI_FALLBACK_MODELS.split(",")
        .map((m) => m.trim())
        .filter(Boolean);

    return {
        geminiApiKey: parsed.GEMINI_API_KEY,
        geminiModel: parsed.GEMINI_MODEL,
        geminiFallbackModels: fallbackModels,
    };
}