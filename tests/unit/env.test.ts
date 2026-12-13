import { describe, expect, it } from "vitest";
import { parseServerEnv } from "@/lib/server/env";

describe("parseServerEnv", () => {
    it("parses primary and comma-separated fallback models", () => {
        const env = parseServerEnv({
            GEMINI_API_KEY: "test-key",
            GEMINI_MODEL: "gemini-primary",
            GEMINI_FALLBACK_MODELS: "gemini-fb-1, gemini-fb-2 , ",
        });

        expect(env).toEqual({
            geminiApiKey: "test-key",
            geminiModel: "gemini-primary",
            geminiFallbackModels: ["gemini-fb-1", "gemini-fb-2"],
        });
    });

    it("throws when GEMINI_API_KEY is missing", () => {
        expect(() =>
            parseServerEnv({
                GEMINI_MODEL: "gemini-primary",
            }),
        ).toThrow();
    });
});