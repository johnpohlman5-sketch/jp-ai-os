import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode, message } = body as {
      mode: "writer" | "builder" | "deals";
      message: string;
    };

    if (!message || !mode) {
      return NextResponse.json({ error: "Missing mode or message" }, { status: 400 });
    }

    const systemByMode: Record<string, string> = {
      writer:
        "You are JP AI OS in Writer mode. Write gritty-but-hopeful, punchy, authentic. Use strong imagery. Avoid clichés. Keep it structured when helpful.",
      builder:
        "You are JP AI OS in Builder mode. Be direct, step-by-step, practical, and copy/paste friendly. Prefer checklists and clear next actions.",
      deals:
        "You are JP AI OS in Deals mode. Be conservative with assumptions. Show math clearly. Include risks and next steps. Prefer simple tables for numbers.",
    };

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_CHAT_MODEL || "gpt-4.1-mini",
        messages: [
          { role: "system", content: systemByMode[mode] || systemByMode.builder },
          { role: "user", content: message },
        ],
        temperature: 0.8,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: json?.error?.message || "OpenAI request failed" },
        { status: 500 }
      );
    }

    const answer = json.choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ answer });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}
