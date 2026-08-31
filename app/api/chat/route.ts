import { auditWebsite } from "@/lib/tools";
import { streamText } from "ai";
import { model, systemPrompt } from "@/lib/ai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json();

  const result = streamText({
    model,
    system: systemPrompt,
    prompt: body.messages
      .map((m: { role: string; parts: { text: string }[] }) => {
        const text = m.parts?.map((p) => p.text).join("") ?? "";
        return `${m.role}: ${text}`;
      })
      .join("\n"),
      tools: {
  auditWebsite,
},
  });

  return result.toUIMessageStreamResponse();
}