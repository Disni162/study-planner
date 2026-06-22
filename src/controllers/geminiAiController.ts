import { Request, Response } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  throw new Error(
    "GOOGLE_API_KEY is missing in .env file"
  );
}

const genAI = new GoogleGenerativeAI(apiKey);




// GENERATE AI NOTE


export const generateNote = async (
  req: Request,
  res: Response
) => {
  try {

    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required"
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash",
    });

    const prompt = `
You are an expert study assistant.

Create a detailed study note about:

${topic}

Include:

1. Introduction
2. Main Concepts
3. Detailed Explanation
4. Real World Examples
5. Important Exam Points
6. Summary

Format using headings and bullet points.

Make it student friendly.
`;

    console.log("Before Gemini Note Call");

    const result = await model.generateContent(
      prompt
    );

    console.log("After Gemini Note Call");

    const note =
      result.response.text();

    return res.status(200).json({
      success: true,
      note,
    });

  } catch (error: any) {

    console.error(
      "NOTE GENERATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to generate note"
    });

  }
};





// SUMMARIZE NOTE


export const summarizeNote = async (
  req: Request,
  res: Response
) => {
  try {

    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Content is required"
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
Summarize the following study note.

${content}

Requirements:

- Use bullet points
- Keep it short
- Include only key concepts
- Student friendly
`;

    console.log("Before Gemini Summary Call");

    const result = await model.generateContent(
      prompt
    );

    console.log("After Gemini Summary Call");

    const summary =
      result.response.text();

    return res.status(200).json({
      success: true,
      summary,
    });

  } catch (error: any) {

    console.error(
      "SUMMARY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to summarize note"
    });

  }
};