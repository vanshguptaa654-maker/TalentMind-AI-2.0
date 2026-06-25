const askGemini = require("./gemini");

async function hiddenGemDetector(candidate, jobData) {
  try {
    const prompt = `
You are a Senior Technical Recruiter.

Analyze whether this candidate is a Hidden Gem.

A Hidden Gem candidate may:
- Miss some required keywords
- Have relevant projects
- Show strong learning ability
- Possess transferable skills
- Demonstrate practical experience

Job Requirements:
${JSON.stringify(jobData, null, 2)}

Candidate Profile:
${JSON.stringify(candidate, null, 2)}

Return ONLY valid JSON.

{
  "hiddenGem": true,
  "confidence": 90,
  "reason": "",
  "strengths": [],
  "missingSkills": [],
  "recommendation": ""
}
`;

    const response = await askGemini(prompt);

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);

  } catch (error) {
    console.error(
      "Hidden Gem Detection Error:",
      error
    );

    return {
      hiddenGem: false,
      confidence: 0,
      reason: "Unable to evaluate candidate.",
      strengths: [],
      missingSkills: [],
      recommendation: "Manual Review Recommended"
    };
  }
}

module.exports = hiddenGemDetector;