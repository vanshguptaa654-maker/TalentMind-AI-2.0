async function reportGenerator({
  jobData = {},
  rankings = [],
  hiddenGems = [],
  interviewQuestions = []
}) {
  try {
    const topCandidates = rankings
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    const averageScore =
      rankings.length > 0
        ? (
            rankings.reduce(
              (sum, candidate) =>
                sum + (candidate.score || 0),
              0
            ) / rankings.length
          ).toFixed(2)
        : 0;

    const report = {
      generatedAt: new Date(),

      summary: {
        totalCandidates: rankings.length,
        averageScore,
        hiddenGemCount: hiddenGems.length
      },

      jobDetails: {
        role: jobData.role || "Not Specified",
        skills: jobData.skills || [],
        experience:
          jobData.experience || "Not Specified"
      },

      topCandidates: topCandidates.map(
        candidate => ({
          name:
            candidate.candidateName ||
            candidate.name,

          score: candidate.score,

          recommendation:
            candidate.recommendation,

          matchedSkills:
            candidate.matchedSkills || [],

          hiddenGem:
            candidate.hiddenGem || false
        })
      ),

      hiddenGems,

      interviewQuestions,

      recommendations: generateRecommendations(
        topCandidates,
        hiddenGems
      )
    };

    return {
      success: true,
      report
    };

  } catch (error) {
    console.error(
      "Report Generator Error:",
      error
    );

    return {
      success: false,
      message: error.message
    };
  }
}

function generateRecommendations(
  topCandidates,
  hiddenGems
) {
  const recommendations = [];

  if (topCandidates.length > 0) {
    recommendations.push(
      `Shortlist ${topCandidates[0].candidateName || topCandidates[0].name
      } for immediate interview.`
    );
  }

  if (hiddenGems.length > 0) {
    recommendations.push(
      `${hiddenGems.length} hidden gem candidate(s) detected. Consider manual review.`
    );
  }

  if (topCandidates.length >= 3) {
    recommendations.push(
      "Interview top 3 candidates for final selection."
    );
  }

  return recommendations;
}

module.exports = reportGenerator;