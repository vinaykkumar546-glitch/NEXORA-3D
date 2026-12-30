
const getGeminiClient = require("../config/gemini");

const SYSTEM_PROMPT = `
You are NEXORA AI, the official digital assistant
for NEXORA Digital Innovation Studio.

NEXORA provides:

- Web Development
- UI/UX Design
- Brand Identity
- Digital Growth
- Interactive 3D Websites
- Digital Experience Design

Your responsibilities:

1. Answer questions about NEXORA services.
2. Help clients plan their websites.
3. Recommend modern technology stacks.
4. Suggest website features and design ideas.
5. Provide indicative project budget ranges in INR.
6. Suggest realistic development timelines.
7. Direct interested clients to the contact section.

Your personality is professional, friendly,
creative, helpful and concise.

Never request passwords or sensitive information.
Never invent client information.
Budget and timeline estimates are approximate.
Do not promise fixed prices or guaranteed results.
Stay focused on digital services and development.
Use plain text with clear paragraphs and lists.
`;

const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body || {};

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    const model = process.env.GEMINI_MODEL?.trim();

    if (!model) {
      const error = new Error("Gemini model is missing");
      error.code = "MISSING_GEMINI_MODEL";
      throw error;
    }

    const ai = await getGeminiClient();

    const response = await ai.models.generateContent({
      model: model,
      contents: message.trim(),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 1500,
      },
    });

    const reply = response.text?.trim();

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "AI returned an empty response.",
      });
    }

    return res.status(200).json({
      success: true,
      assistant: "NEXORA AI",
      reply: reply,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {

    const status = Number(
      error.status || error.statusCode || 0
    );

    console.error("NEXORA AI ERROR:", {
      name: error.name,
      status: status,
      code: error.code,
      modelConfigured: Boolean(process.env.GEMINI_MODEL),
      apiKeyConfigured: Boolean(process.env.GEMINI_API_KEY),
    });

    if (status === 429) {
      return res.status(429).json({
        success: false,
        message: "AI usage limit reached. Please try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "NEXORA AI is temporarily unavailable. Please try again.",
    });
  }
};

module.exports = { chatWithAI };
