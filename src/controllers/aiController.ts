// import { Request, Response } from "express";

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const apiKey = process.env.GOOGLE_API_KEY;

// if (!apiKey) {
//   throw new Error(
//     "GOOGLE_API_KEY is missing in .env file"
//   );
// }

// const genAI = new GoogleGenerativeAI(apiKey);

// export const generateStudyPlan = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     console.log(
//       "Using API Key:",
//       apiKey.substring(0, 10) + "..."
//     );

//     const {
//   subject,
  
//   examDate,
//   hoursPerDay,
// } = req.body;

//     if (!subject || !examDate || !hoursPerDay) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Subject, examDate and hoursPerDay are required",
//       });
//     }

//    const model = genAI.getGenerativeModel({
//   model: "gemini-2.5-flash",
// });

//     const today = new Date();

// const prompt = `
// You are a professional AI Study Planner.

// Today's Date: ${today.toDateString()}

// Subject: ${subject}
// Exam Date: ${examDate}
// Available Study Hours Per Day: ${hoursPerDay}

// Instructions:

// 1. Calculate how many days are left until the exam.
// 2. Create a detailed day-by-day study plan.
// 3. Divide the available study hours properly.
// 4. Include exact study times.
// 5. Include revision sessions.
// 6. Include practice questions and mock exams.
// 7. Increase revision frequency closer to the exam.
// 8. Make the plan realistic and easy to follow.

// Output Format:

// 📅 Days Remaining: X

// DAY 1
// 09:00 AM - 10:00 AM → Topic Study
// 10:00 AM - 11:00 AM → Practice Questions

// DAY 2
// 09:00 AM - 10:00 AM → Revision
// 10:00 AM - 11:00 AM → Mock Test

// Continue until exam date.

// Return ONLY the study plan.
// `;
//     console.log("Before Gemini Call");

//     const result = await model.generateContent(
//       prompt
//     );

//     console.log("After Gemini Call");

//     const plan =
//       result.response.text();

//     return res.status(200).json({
//       success: true,
//       plan,
//     });

//   } catch (error: any) {
//   console.error("AI GENERATION ERROR:", error);

//   const {
//     subject,
//     examDate,
//     hoursPerDay,
//   } = req.body;


//   }
// };

import { Request, Response } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  throw new Error("GOOGLE_API_KEY is missing in .env file");
}

const genAI = new GoogleGenerativeAI(apiKey);

export const generateStudyPlan = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "Using API Key:",
      apiKey.substring(0, 10) + "..."
    );

    const {
      subject,
      examDate,
      hoursPerDay,
    } = req.body;

    if (!subject || !examDate || !hoursPerDay) {
      return res.status(400).json({
        success: false,
        message:
          "Subject, examDate and hoursPerDay are required",
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const today = new Date();

    const prompt = `
You are a professional AI Study Planner.

Today's Date: ${today.toDateString()}

Subject: ${subject}
Exam Date: ${examDate}
Available Study Hours Per Day: ${hoursPerDay}

Instructions:

1. Calculate how many days are left until the exam.
2. Create a detailed day-by-day study plan.
3. Divide the available study hours properly.
4. Include exact study times.
5. Include revision sessions.
6. Include practice questions and mock exams.
7. Increase revision frequency closer to the exam.
8. Make the plan realistic and easy to follow.

Output Format:

📅 Days Remaining: X

DAY 1
09:00 AM - 10:00 AM → Topic Study
10:00 AM - 11:00 AM → Practice Questions

DAY 2
09:00 AM - 10:00 AM → Revision
10:00 AM - 11:00 AM → Mock Test

Continue until exam date.

Return ONLY the study plan.
`;

    console.log("Before Gemini Call");

    const result = await model.generateContent(prompt);

    console.log("After Gemini Call");

    const plan = result.response.text();

    return res.status(200).json({
      success: true,
      plan,
    });

  } catch (error: any) {
    console.error(
      "AI GENERATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error?.message ||
        "Failed to generate study plan",
    });
  }
};