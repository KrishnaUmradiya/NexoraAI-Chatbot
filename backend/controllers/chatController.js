import { generateGeminiReply } from "../services/geminiService.js";

export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    // Validate message
    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    // Check API key
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        error: "Gemini API key is missing",
      });
    }

    // Generate AI response
    const reply = await generateGeminiReply(message.trim());

    return res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    const status = error.status || error.statusCode;

    // Rate limit exceeded
    if (status === 429 || error.code === "too_many_requests") {
      return res.status(429).json({
        success: false,
        error:
          "Nexora AI has reached its daily API limit. Please try again after some time.",
        errorType: "RATE_LIMIT",
      });
    }

    // Invalid API key
    if (status === 401 || status === 403) {
      return res.status(status).json({
        success: false,
        error: "Gemini API authentication failed.",
        errorType: "AUTH_ERROR",
      });
    }

    // Invalid request
    if (status === 400) {
      return res.status(400).json({
        success: false,
        error: "Invalid request. Please try another message.",
        errorType: "INVALID_REQUEST",
      });
    }

    // Gemini service unavailable
    if (status === 503 || status === 502) {
      return res.status(503).json({
        success: false,
        error: "Nexora AI is temporarily unavailable. Please try again later.",
        errorType: "SERVICE_UNAVAILABLE",
      });
    }

    // Network or unexpected error
    return res.status(500).json({
      success: false,
      error: "Something went wrong. Please try again.",
      errorType: "SERVER_ERROR",
    });
  }
};
