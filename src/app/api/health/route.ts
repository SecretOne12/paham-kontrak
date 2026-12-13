import { NextResponse } from "next/server";
import { parseServerEnv } from "@/lib/server/env";

export async function GET() {
    try {
        const env = parseServerEnv();
        return NextResponse.json({
            status: "ok",
            aiConfigured: true,
            primaryModel: env.geminiModel,
            fallbackCount: env.geminiFallbackModels.length,
        });
    } catch {
        return NextResponse.json(
            {
                status: "degraded",
                aiConfigured: false,
            },
            { status: 200 },
        );
    }
}