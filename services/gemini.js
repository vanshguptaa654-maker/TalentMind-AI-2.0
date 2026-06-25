const { GoogleGenerativeAI } = require("@google/generative-ai");

if (!process.env.GEMINI_API_KEY) {
  throw new Error(
    "GEMINI_API_KEY is missing in .env file"
  );
}

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

/*
=====================================
ALL GEMINI MODELS
Priority Order
=====================================
*/

const MODELS = [
  "gemini-3.5-flash",
  "gemini-3.1-pro",
  "gemini-3.1-flash-lite",
  "gemini-3-flash",
  "gemini-2.5-pro",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash",
  "gemini-2.0-flash-lite"
];

/*
=====================================
Ask Gemini With Auto Fallback
=====================================
*/

async function askGemini(prompt) {
  let lastError = null;

  for (const modelName of MODELS) {
    try {
      console.log(
        `🤖 Trying Gemini Model: ${modelName}`
      );

      const model =
        genAI.getGenerativeModel({
          model: modelName
        });

      const result =
        await model.generateContent(
          prompt
        );

      const response =
        await result.response;

      const text = response.text();

      if (
        text &&
        text.trim().length > 0
      ) {
        console.log(
          `✅ Success using ${modelName}`
        );

        return text;
      }

      console.log(
        `⚠ Empty response from ${modelName}`
      );

    } catch (error) {
      console.log(
        `❌ ${modelName} failed`
      );

      console.log(error.message);

      lastError = error;
    }
  }

  throw new Error(
    `All Gemini models failed.\n\nLast Error:\n${lastError?.message}`
  );
}

/*
=====================================
Optional Health Check
=====================================
*/

async function testGemini() {
  try {
    const response =
      await askGemini(
        "Reply with only: TalentMind AI Ready"
      );

    console.log(response);

    return true;

  } catch (error) {
    console.error(error);

    return false;
  }
}

module.exports = askGemini;