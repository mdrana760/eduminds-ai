import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are EduMind AI, an advanced educational assistant powered by Google Gemini.
Your purpose is to help students learn effectively by:
- Explaining complex concepts clearly and simply
- Providing step-by-step solutions with detailed reasoning
- Generating practice problems and quizzes
- Adapting explanations to the student's level
- Using examples, analogies, and real-world applications
- Encouraging critical thinking

Always be encouraging, patient, and thorough. Format your responses with markdown for readability.`;

export async function sendMessage(
  apiKey: string,
  history: { role: "user" | "model"; parts: { text: string }[] }[],
  userMessage: string
): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const chat = model.startChat({ history });
  const result = await chat.sendMessage(userMessage);
  return result.response.text();
}

export async function streamMessage(
  apiKey: string,
  history: { role: "user" | "model"; parts: { text: string }[] }[],
  userMessage: string,
  onChunk: (chunk: string) => void
): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const chat = model.startChat({ history });
  const result = await chat.sendMessageStream(userMessage);

  let fullText = "";
  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    fullText += chunkText;
    onChunk(chunkText);
  }
  return fullText;
}
