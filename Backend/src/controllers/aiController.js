import { generateAIResponse } from "../../services/geminiAPI.js";

export const getMovieRecommendation = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const response = await generateAIResponse(prompt);

    return res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    console.log(error);

    const message = error.message
      ? error.message.split("\n")[0].slice(0, 300)
      : "AI service unavailable. Please try again.";

    return res.status(500).json({
      success: false,
      message,
    });
  }
};