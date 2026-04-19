/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { QuestionPaperData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const generateQuestionPaper = async (
  formData: {
    institutionName: string;
    className: string;
    subject: string;
    chapter: string;
    questionCount: number;
  }
): Promise<QuestionPaperData> => {
  const prompt = `
    Generate a professional school question paper in Bengali for ${formData.subject}.
    Class: ${formData.className}
    Chapter: ${formData.chapter}
    Number of Creative Questions: ${formData.questionCount}

    The structure for each creative question must strictly include:
    1. A stimulus ( উদ্দীপক - a paragraph or story)
    2. Four sub-questions (ক: ১ নম্বর, খ: ২ নম্বর, গ: ৩ নম্বর, ঘ: ৪ নম্বর)
    - ক: জ্ঞানমূলক (Knowledge)
    - খ: অনুধাবনমূলক (Understanding)
    - গ: প্রয়োগমূলক (Application)
    - ঘ: উচ্চতর চিন্তন দক্ষতা (Higher Order Thinking)

    Return the final response as a JSON object strictly following this structure (No markdown code blocks, just raw JSON):
    {
      "institutionName": "${formData.institutionName}",
      "className": "${formData.className}",
      "subject": "${formData.subject}",
      "chapter": "${formData.chapter}",
      "questionCount": ${formData.questionCount},
      "timeLimit": "২ ঘণ্টা ৩০ মিনিট",
      "fullMarks": ${formData.questionCount * 10},
      "questions": [
        {
          "id": "1",
          "stimulus": "উদ্দীপক এখানে লিখুন...",
          "subQuestions": {
            "a": "প্রশ্ন ক (১)",
            "b": "প্রশ্ন খ (২)",
            "c": "প্রশ্ন গ (৩)",
            "d": "প্রশ্ন ঘ (৪)"
          },
          "marks": 10
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const responseText = response.text.trim();
    const data = JSON.parse(responseText) as QuestionPaperData;
    
    return data;
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("প্রশ্ন তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
  }
};
