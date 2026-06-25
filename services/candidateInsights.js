const askGemini = require("./gemini");

async function candidateInsights(
  candidate = {},
  jobData = {}
) {
  try {
    const prompt = `
You are a Senior HR Recruiter and Talent Intelligence Expert.

Analyze the candidate profile against the job requirements.

JOB REQUIREMENTS:
${JSON.stringify(jobData, null, 2)}

CANDIDATE PROFILE:
${JSON.stringify(candidate, null, 2)}

Return ONLY valid JSON:

{
  "strengths": [],
  "risks": [],
  "skillMatch": 0,
  "experienceMatch": 0,
  "potential": "",
  "recommendedRole": "",
  "hireRecommendation": "",
  "summary": ""
}
`;

    const response = await askGemini(prompt);

    const cleanedResponse = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let insights;

    try {
      insights = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error(
        "JSON Parse Error:",
        parseError
      );

      insights = {
        strengths: [
          "Relevant skills identified"
        ],
        risks: [
          "AI returned invalid format"
        ],
        skillMatch: 75,
        experienceMatch: 75,
        potential: "Medium",
        recommendedRole: "General Candidate",
        hireRecommendation:
          "Manual Review Required",
        summary:
          "AI response could not be parsed."
      };
    }

    return {
      success: true,
      candidateName:
        candidate.name || "Unknown",
      insights
    };

  } catch (error) {
    console.error(
      "Candidate Insights Error:",
      error
    );

    return {
      success: false,
      candidateName:
        candidate.name || "Unknown",
      insights: {
        strengths: [
          "Profile available for review"
        ],
        risks: [
          "AI analysis unavailable"
        ],
        skillMatch: 0,
        experienceMatch: 0,
        potential: "Unknown",
        recommendedRole:
          "Manual Review",
        hireRecommendation:
          "Needs Further Evaluation",
        summary:
          "Unable to generate AI insights."
      }
    };
  }
}

module.exports = candidateInsights;