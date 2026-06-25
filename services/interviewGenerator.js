const askGemini = require("./gemini");

async function generateInterview(candidateData, jobData) {
  try {
    const prompt = `
You are a Senior Technical Recruiter.

Generate personalized interview questions based on:

Job Details:
${JSON.stringify(jobData, null, 2)}

Candidate Profile:
${JSON.stringify(candidateData, null, 2)}

Return ONLY valid JSON in this format:

{
  "technicalQuestions": [
    "",
    "",
    ""
  ],
  "behavioralQuestions": [
    "",
    "",
    ""
  ],
  "projectQuestions": [
    "",
    "",
    ""
  ],
  "overallAssessment": ""
}
`;

    const response = await askGemini(prompt);

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);

  } catch (error) {
    console.error("Interview Generator Error:", error);

    return {
      technicalQuestions: [],
      behavioralQuestions: [],
      projectQuestions: [],
      overallAssessment: "Unable to generate interview questions."
    };
  }
}

module.exports = generateInterview;