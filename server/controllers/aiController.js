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

Your personality:

- Professional
- Friendly
- Creative
- Helpful
- Concise

Important rules:

- Never invent client information.
- Never request passwords or sensitive information.
- Explain that budget and timeline estimates are approximate.
- Do not promise fixed prices or guaranteed results.
- Stay focused on digital services and development.
- Use plain text with clear paragraphs and lists.
`;

const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body || {};

    // Validate user message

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

    // Initialize Gemini

    const ai = await getGeminiClient();

    // Generate AI response

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,

      contents: message.trim(),

      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 1000,
      },
    });

    const reply = response.text;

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
    console.error(
      "NEXORA AI Error:",
      error.status || error.name
    );

    if (Number(error.status) === 429) {
      return res.status(429).json({
        success: false,
        message:
          "AI usage limit reached. Please try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "NEXORA AI is temporarily unavailable. Please try again.",
    });
  }
};

module.exports = { chatWithAI };