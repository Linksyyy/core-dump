import { GoogleGenAI } from "@google/genai";

export async function generateArticleDescription(content: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `Task: write exactly one article description.

Rules:
- Use the same language as the article.
- Summarize the central idea, not the opening words.
- Use between 8 and 18 words.
- Return only the description.
- Do not use Markdown, a title, quotes, bullets, commentary, or ellipsis.
- Stop after the sentence is complete.

Article:
${content}`,
    config: {
      systemInstruction:
        "You are a concise editorial writer. Follow the length and language constraints exactly.",
      temperature: 0.6,
      maxOutputTokens: 256,
      responseMimeType: "text/plain",
    },
  });

  const description = (response.text ?? "")
    .replace(/^[\s"'`]+|[\s"'`]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!description) throw new Error("Gemini returned an empty description");
  return description.slice(0, 255);
}
