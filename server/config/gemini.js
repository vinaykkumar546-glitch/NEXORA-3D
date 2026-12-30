let client;

async function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing");
  }

  if (!client) {
    const { GoogleGenAI } = await import("@google/genai");

    client = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  return client;
}

module.exports = getGeminiClient;