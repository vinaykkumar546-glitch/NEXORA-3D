
let client;

async function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    const error = new Error("Gemini API key is missing");
    error.code = "MISSING_GEMINI_API_KEY";
    throw error;
  }

  if (!client) {
    const { GoogleGenAI } = await import("@google/genai");

    client = new GoogleGenAI({
      apiKey: apiKey,
    });
  }

  return client;
}

module.exports = getGeminiClient;
