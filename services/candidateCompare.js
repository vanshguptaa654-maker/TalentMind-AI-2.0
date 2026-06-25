async function candidateCompare(
  candidateA,
  candidateB,
  jobData
) {
  try {
    const requiredSkills = (
      jobData.skills || []
    ).map(skill =>
      skill.toLowerCase().trim()
    );

    const skillsA = (
      candidateA.skills || []
    ).map(skill =>
      skill.toLowerCase().trim()
    );

    const skillsB = (
      candidateB.skills || []
    ).map(skill =>
      skill.toLowerCase().trim()
    );

    const matchedA = requiredSkills.filter(skill =>
      skillsA.includes(skill)
    );

    const matchedB = requiredSkills.filter(skill =>
      skillsB.includes(skill)
    );

    const expA =
      Number(candidateA.experienceYears) || 0;

    const expB =
      Number(candidateB.experienceYears) || 0;

    const projectsA =
      candidateA.projects?.length || 0;

    const projectsB =
      candidateB.projects?.length || 0;

    const scoreA =
      matchedA.length * 10 +
      expA * 5 +
      projectsA * 3;

    const scoreB =
      matchedB.length * 10 +
      expB * 5 +
      projectsB * 3;

    let winner = "Tie";

    if (scoreA > scoreB) {
      winner =
        candidateA.name || "Candidate A";
    } else if (scoreB > scoreA) {
      winner =
        candidateB.name || "Candidate B";
    }

    return {
      success: true,

      winner,

      candidateA: {
        name:
          candidateA.name || "Candidate A",
        score: scoreA,
        matchedSkills: matchedA,
        experienceYears: expA,
        projects: projectsA
      },

      candidateB: {
        name:
          candidateB.name || "Candidate B",
        score: scoreB,
        matchedSkills: matchedB,
        experienceYears: expB,
        projects: projectsB
      },

      comparison: {
        skillMatch: {
          candidateA: matchedA.length,
          candidateB: matchedB.length
        },

        experience: {
          candidateA: expA,
          candidateB: expB
        },

        projects: {
          candidateA: projectsA,
          candidateB: projectsB
        }
      }
    };

  } catch (error) {
    console.error(
      "Candidate Comparison Error:",
      error
    );

    return {
      success: false,
      message: error.message
    };
  }
}

module.exports = candidateCompare;