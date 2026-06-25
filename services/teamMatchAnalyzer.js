async function teamMatchAnalyzer(candidates = []) {
  try {
    const team = {
      frontend: null,
      backend: null,
      devops: null,
      aiMl: null
    };

    const frontendKeywords = [
      "react",
      "next.js",
      "vue",
      "angular",
      "javascript",
      "html",
      "css"
    ];

    const backendKeywords = [
      "node.js",
      "express",
      "mongodb",
      "mysql",
      "postgresql",
      "java",
      "spring"
    ];

    const devopsKeywords = [
      "aws",
      "docker",
      "kubernetes",
      "jenkins",
      "terraform",
      "azure"
    ];

    const aiKeywords = [
      "python",
      "tensorflow",
      "pytorch",
      "machine learning",
      "deep learning",
      "llm",
      "ai"
    ];

    let frontendScore = -1;
    let backendScore = -1;
    let devopsScore = -1;
    let aiScore = -1;

    candidates.forEach(candidate => {
      const skills = (candidate.skills || []).map(
        skill => skill.toLowerCase()
      );

      const currentFrontendScore =
        skills.filter(skill =>
          frontendKeywords.includes(skill)
        ).length;

      const currentBackendScore =
        skills.filter(skill =>
          backendKeywords.includes(skill)
        ).length;

      const currentDevopsScore =
        skills.filter(skill =>
          devopsKeywords.includes(skill)
        ).length;

      const currentAiScore =
        skills.filter(skill =>
          aiKeywords.includes(skill)
        ).length;

      if (currentFrontendScore > frontendScore) {
        frontendScore = currentFrontendScore;
        team.frontend = candidate;
      }

      if (currentBackendScore > backendScore) {
        backendScore = currentBackendScore;
        team.backend = candidate;
      }

      if (currentDevopsScore > devopsScore) {
        devopsScore = currentDevopsScore;
        team.devops = candidate;
      }

      if (currentAiScore > aiScore) {
        aiScore = currentAiScore;
        team.aiMl = candidate;
      }
    });

    return {
      success: true,

      recommendedTeam: {
        frontend:
          team.frontend?.name || "Not Found",

        backend:
          team.backend?.name || "Not Found",

        devops:
          team.devops?.name || "Not Found",

        aiMl:
          team.aiMl?.name || "Not Found"
      },

      reasoning: {
        frontend:
          "Best frontend skill match",

        backend:
          "Best backend skill match",

        devops:
          "Best DevOps/cloud skill match",

        aiMl:
          "Best AI/ML skill match"
      }
    };

  } catch (error) {
    console.error(
      "Team Match Analyzer Error:",
      error
    );

    return {
      success: false,
      message: error.message
    };
  }
}

module.exports = teamMatchAnalyzer;