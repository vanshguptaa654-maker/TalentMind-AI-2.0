const hiddenGemDetector = require("./hiddenGemDetector");

function normalizeSkill(skill = "") {
  return skill
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

async function rankCandidates(
  jobData = {},
  candidates = []
) {
  try {

    const rankedCandidates = [];

    const requiredSkills =
      (jobData.skills || []).map(
        normalizeSkill
      );

    const requiredExperience =
      Number(
        jobData.experienceYears || 0
      );

    for (const candidate of candidates) {

      const candidateSkills =
        (candidate.skills || []).map(
          normalizeSkill
        );

      /*
      ============================
      Skill Matching
      ============================
      */

      const matchedSkills =
        requiredSkills.filter(
          skill =>
            candidateSkills.includes(
              skill
            )
        );

      const missingSkills =
        requiredSkills.filter(
          skill =>
            !candidateSkills.includes(
              skill
            )
        );

      let skillScore = 0;

      if (requiredSkills.length > 0) {
        skillScore =
          (matchedSkills.length /
            requiredSkills.length) *
          60;
      }

      /*
      ============================
      Experience Score
      ============================
      */

      const candidateExperience =
        Number(
          candidate.experienceYears || 0
        );

      let experienceScore = 0;

      if (requiredExperience === 0) {
        experienceScore = 15;
      } else {
        experienceScore = Math.min(
          (candidateExperience /
            requiredExperience) *
            15,
          15
        );
      }

      /*
      ============================
      Projects Score
      ============================
      */

      const projects =
        candidate.projects || [];

      const projectScore =
        Math.min(
          projects.length * 3,
          10
        );

      /*
      ============================
      Certifications Score
      ============================
      */

      const certifications =
        candidate.certifications || [];

      const certificationScore =
        Math.min(
          certifications.length * 2,
          10
        );

      /*
      ============================
      Resume Quality
      ============================
      */

      let qualityScore = 0;

      if (
        candidate.summary &&
        candidate.summary.length > 50
      ) {
        qualityScore += 5;
      }

      /*
      ============================
      Final Score
      ============================
      */

      let finalScore =
        skillScore +
        experienceScore +
        projectScore +
        certificationScore +
        qualityScore;

      /*
      ============================
      Hidden Gem
      ============================
      */

      const hiddenGemResult =
        await hiddenGemDetector(
          candidate,
          jobData
        );

      if (
        hiddenGemResult.hiddenGem
      ) {
        finalScore += 5;
      }

      finalScore = Math.min(
        Math.round(finalScore),
        100
      );

      /*
      ============================
      Recommendation
      ============================
      */

      let recommendation =
        "Not Recommended";

      if (finalScore >= 90) {
        recommendation =
          "Strong Hire";
      } else if (
        finalScore >= 75
      ) {
        recommendation =
          "Recommended";
      } else if (
        finalScore >= 60
      ) {
        recommendation =
          "Interview Worthy";
      }

      rankedCandidates.push({
        candidateName:
          candidate.name ||
          "Unknown Candidate",

        score: finalScore,

        recommendation,

        rank: 0,

        hiddenGem:
          hiddenGemResult.hiddenGem ||
          false,

        hiddenGemReason:
          hiddenGemResult.reason ||
          "",

        matchedSkills,

        missingSkills,

        skillMatchPercentage:
          requiredSkills.length > 0
            ? Math.round(
                (matchedSkills.length /
                  requiredSkills.length) *
                  100
              )
            : 0,

        experienceYears:
          candidateExperience,

        projectCount:
          projects.length,

        certifications:
          certifications.length
      });
    }

    /*
    ============================
    Sort Ranking
    ============================
    */

    rankedCandidates.sort(
      (a, b) => b.score - a.score
    );

    rankedCandidates.forEach(
      (candidate, index) => {
        candidate.rank = index + 1;
      }
    );

    return {
      success: true,
      totalCandidates:
        rankedCandidates.length,
      rankings: rankedCandidates
    };

  } catch (error) {

    console.error(
      "Ranking Engine Error:",
      error
    );

    return {
      success: false,
      rankings: [],
      message: error.message
    };
  }
}

module.exports = rankCandidates;