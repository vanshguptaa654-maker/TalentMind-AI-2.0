const askGemini = require("./gemini");

async function chatRecruiter(
  question,
  candidates = [],
  jobData = {},
  rankings = []
) {
  try {
    const prompt = `
You are TalentMind AI, an expert AI Recruitment Assistant.

Your responsibilities:
- Analyze candidates
- Explain rankings
- Compare candidates
- Recommend hiring decisions
- Identify hidden gems
- Answer recruiter questions

Job Information:
${JSON.stringify(jobData, null, 2)}

Candidates:
${JSON.stringify(candidates, null, 2)}

Candidate Rankings:
${JSON.stringify(rankings, null, 2)}

Recruiter Question:
"${question}"

Rules:
1. Use ONLY the provided data.
2. Be concise and professional.
3. Justify every recommendation.
4. Mention strengths and weaknesses when relevant.
5. Explain ranking decisions clearly.

Return ONLY valid JSON.

{
  "answer": "",
  "recommendation": "",
  "confidence": 0,
  "topCandidates": [],
  "insights": []
}
`;

    const response = await askGemini(prompt);

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(cleaned);

    return {
      success: true,
      ...result
    };

  } catch (error) {
    console.error(
      "Recruiter Chat Error:",
      error
    );

    return {
      success: false,
      answer:
        "Unable to process recruiter query.",
      recommendation:
        "Please review candidate rankings manually.",
      confidence: 0,
      topCandidates: [],
      insights: []
    };
  }
}

module.exports = chatRecruiter;