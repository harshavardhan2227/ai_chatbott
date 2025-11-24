// app/api/chat/route.ts
import { createOpenAI } from "@ai-sdk/openai";
import {
  streamText,
  convertToModelMessages,
  type UIMessage,
} from "ai";

// Perplexity Sonar via OpenAI-compatible API
const perplexity = createOpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY!,
  baseURL: "https://api.perplexity.ai", // Perplexity endpoint
  name: "perplexity",                   // just a label
});

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    // Sonar models: "sonar-pro", "sonar-reasoning", "sonar"
    model: perplexity.chat("sonar-pro"),
    messages: convertToModelMessages(messages),
    // optional:
    // temperature: 0.7,
    // maxTokens: 512,
  });

  return result.toUIMessageStreamResponse();
}
