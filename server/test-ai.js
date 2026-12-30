require("dotenv").config();

async function testGemini() {
  try {
    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const model = process.env.GEMINI_MODEL;

    console.log("Testing Gemini API...");
    console.log("Model:", model);

    const response = await ai.models.generateContent({
      model: model,
      contents: "Say hello in one sentence.",
    });

    console.log("AI Response:", response.text);
    console.log("Gemini API is working!");

  } catch (error) {
    console.log("GEMINI TEST FAILED");
    console.log("Status:", error.status);
    console.log(
      "Details:",
      String(error.message || "").replace(
        /AIza[\w-]+/g,
        "[API KEY HIDDEN]"
      )
    );
  }
}

testGemini();