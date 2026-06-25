async function smartShortlist(
  candidates = [],
  limit = 5
) {
  try {

    if (
      !Array.isArray(candidates) ||
      candidates.length === 0
    ) {
      return {
        success: false,
        shortlist: [],
        message:
          "No candidates available"
      };
    }

    /*
    ==========================
    Sort Candidates
    ==========================
    */

    const sortedCandidates =
      [...candidates].sort(
        (a, b) => {

          // Hidden Gems get slight boost
          const scoreA =
            (a.score || 0) +
            (a.hiddenGem ? 3 : 0);

          const scoreB =
            (b.score || 0) +
            (b.hiddenGem ? 3 : 0);

          return scoreB - scoreA;
        }
      );

    /*
    ==========================
    Select Top Candidates
    ==========================
    */

    const shortlisted =
      sortedCandidates
        .slice(0, limit)
        .map((candidate, index) => {

          let reason =
            "Good overall match";

          if (
            candidate.score >= 90
          ) {
            reason =
              "Excellent skill and experience match";
          }
          else if (
            candidate.score >= 75
          ) {
            reason =
              "Strong candidate with relevant skills";
          }
          else if (
            candidate.score >= 60
          ) {
            reason =
              "Potential fit worth interviewing";
          }

          if (
            candidate.hiddenGem
          ) {
            reason +=
              " | Hidden Gem Candidate";
          }

          return {

            shortlistRank:
              index + 1,

            candidateName:
              candidate.candidateName ||
              candidate.name ||
              "Unknown Candidate",

            score:
              candidate.score || 0,

            recommendation:
              candidate.recommendation ||
              "Consider",

            hiddenGem:
              candidate.hiddenGem ||
              false,

            reason
          };
        });

    return {
      success: true,

      totalCandidates:
        candidates.length,

      shortlistedCount:
        shortlisted.length,

      shortlist:
        shortlisted
    };

  } catch (error) {

    console.error(
      "Smart Shortlist Error:",
      error
    );

    return {
      success: false,
      shortlist: [],
      message:
        error.message
    };
  }
}

module.exports =
  smartShortlist;