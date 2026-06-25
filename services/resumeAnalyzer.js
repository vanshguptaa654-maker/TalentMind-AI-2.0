const askGemini = require("./gemini");

async function analyzeResume(resumeText) {
  try {
    if (
      !resumeText ||
      resumeText.trim().length < 30
    ) {
      return {
        success: false,
        name: "Unknown Candidate",
        skills: [],
        experienceYears: 0,
        education: [],
        projects: [],
        certifications: [],
        summary: "Resume content too short."
      };
    }

    const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the resume below and extract structured information.

Resume:
${resumeText}

Return ONLY valid JSON.

{
  "name": "",
  "email": "",
  "phone": "",
  "skills": [],
  "experienceYears": 0,
  "education": [],
  "projects": [],
  "certifications": [],
  "summary": ""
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
      name: result.name || "Unknown Candidate",
      email: result.email || "",
      phone: result.phone || "",
      skills: result.skills || [],
      experienceYears:
        Number(result.experienceYears) || 0,
      education:
        result.education || [],
      projects:
        result.projects || [],
      certifications:
        result.certifications || [],
      summary:
        result.summary ||
        "No summary generated."
    };

  } catch (error) {
    console.error(
      "Resume Analyzer Error:",
      error
    );

    return {
      success: false,
      name: "Unknown Candidate",
      skills: [],
      experienceYears: 0,
      education: [],
      projects: [],
      certifications: [],
      summary:
        "Failed to analyze resume."
    };
  }
}

module.exports = analyzeResume;