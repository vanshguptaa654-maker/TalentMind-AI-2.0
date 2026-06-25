const askGemini = require("./gemini");

async function analyzeJD(jobDescription) {
  const prompt = `
You are an expert recruiter.

Analyze the following job description and return ONLY valid JSON.

Job Description:
${jobDescription}

Format:
{
  "role":"",
  "experience":"",
  "skills":[],
  "responsibilities":[],
  "mustHave":[],
  "niceToHave":[]
}
`;

  const response = await askGemini(prompt);

  try {
    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    return {
      success: false,
      rawResponse: response
    };
  }
}

module.exports = analyzeJD;