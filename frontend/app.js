const API_URL = "http://localhost:5000";

let jobData = {};
let candidates = [];
let rankings = [];
let scoreChart = null;

/*
====================================
HELPERS
====================================
*/

function updateStats() {
  document.getElementById("totalCandidates").textContent =
    candidates.length;

  if (rankings.length === 0) return;

  const scores = rankings.map(
    c => c.score || 0
  );

  const maxScore = Math.max(...scores);

  const avgScore =
    scores.reduce((a, b) => a + b, 0) /
    scores.length;

  document.getElementById("topScore").textContent =
    maxScore;

  document.getElementById("avgScore").textContent =
    avgScore.toFixed(1);

  const gems = rankings.filter(
    c => c.hiddenGem
  ).length;

  document.getElementById("hiddenGems").textContent =
    gems;
}

function createCard(title, content) {
  return `
    <div class="result-card">
      <h4>${title}</h4>
      <p>${content}</p>
    </div>
  `;
}

/*
====================================
JD ANALYSIS
====================================
*/

document
  .getElementById("analyzeJDBtn")
  .addEventListener("click", async () => {
    try {
      const jd =
        document.getElementById(
          "jobDescription"
        ).value;

      if (!jd) {
        alert("Paste Job Description");
        return;
      }

      const response = await fetch(
        `${API_URL}/analyze-jd`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            jobDescription: jd
          })
        }
      );

      const data =
        await response.json();

      jobData = data.data || data;

      alert(
        "Job Description Analyzed Successfully"
      );

      console.log(jobData);

    } catch (error) {
      console.error(error);
    }
  });

/*
====================================
MULTIPLE RESUME UPLOAD
====================================
*/

document
  .getElementById("uploadBtn")
  .addEventListener("click", async () => {
    try {
      const files =
        document.getElementById(
          "resumeFiles"
        ).files;

      if (!files.length) {
        alert(
          "Please Select Resume Files"
        );
        return;
      }

      document.getElementById(
        "uploadStatus"
      ).innerHTML =
        "⏳ Analyzing resumes...";

      const formData =
        new FormData();

      for (const file of files) {
        formData.append(
          "resumes",
          file
        );
      }

      const response = await fetch(
        `${API_URL}/upload-resumes`,
        {
          method: "POST",
          body: formData
        }
      );

      const data =
        await response.json();

      candidates =
        data.candidates || [];

      renderCandidates();

      // Replacement 2: Updated upload success message
      document.getElementById(
        "uploadStatus"
      ).innerHTML =
        `✅ Successfully analyzed ${candidates.length} resumes`;

      updateStats();

    } catch (error) {
      console.error(error);

      document.getElementById(
        "uploadStatus"
      ).innerHTML =
        "❌ Upload Failed";
    }
  });

/*
====================================
RENDER CANDIDATES
====================================
*/

// Replacement 3: Updated renderCandidates() implementation
function renderCandidates() {

  const container =
    document.getElementById(
      "candidateList"
    );

  container.innerHTML = "";

  candidates.forEach(
    (candidate, index) => {

      container.innerHTML += `
      <div class="result-card">

        <h4>
          ${
            candidate.name ||
            `Candidate ${index + 1}`
          }
        </h4>

        <p>
          <strong>Experience:</strong>
          ${
            candidate.experienceYears || 0
          } Years
        </p>

        <p>
          <strong>Skills:</strong>
          ${
            (candidate.skills || [])
              .join(", ")
          }
        </p>

        <p>
          <strong>Resume:</strong>
          ${
            candidate.fileName ||
            "Uploaded Resume"
          }
        </p>

        <p>
          <strong>Type:</strong>
          ${
            candidate.fileType ||
            "Unknown"
          }
        </p>

      </div>
      `;
    }
  );
}

/*
====================================
RANKING
====================================
*/

document
  .getElementById("rankBtn")
  .addEventListener("click", async () => {
    try {
      // Replacement 1: Updated JD Check object validation
      if (
        Object.keys(jobData).length === 0
      ) {
        alert(
          "Analyze Job Description First"
        );
        return;
      }

      const response = await fetch(
        `${API_URL}/rank-candidates`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            jobData,
            candidates
          })
        }
      );

      const data =
        await response.json();

      rankings =
        data.rankings ||
        data.data ||
        [];

      renderRankings();

      updateChart();

      updateStats();

    } catch (error) {
      console.error(error);
    }
  });

// Replacement 4: Updated renderRankings() implementation
function renderRankings() {

  const container =
    document.getElementById(
      "rankingResult"
    );

  container.innerHTML = "";

  rankings.forEach(
    (candidate, index) => {

      container.innerHTML += `
      <div class="result-card">

        <h3>
          #${index + 1}
          ${candidate.candidateName}
        </h3>

        <p>
          <strong>Score:</strong>
          ${candidate.score}/100
        </p>

        <p>
          ${
            candidate.recommendation ||
            ""
          }
        </p>

        ${
          candidate.hiddenGem
            ? `
            <p>
              ⭐ Hidden Gem
            </p>
            `
            : ""
        }

      </div>
      `;
    }
  );
}

/*
====================================
SHORTLIST
====================================
*/

document
  .getElementById("shortlistBtn")
  .addEventListener("click", async () => {
    try {
      const response = await fetch(
        `${API_URL}/shortlist`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            rankings,
            count: 5
          })
        }
      );

      const data =
        await response.json();

      let html = "";

      (data.shortlist || []).forEach(
        candidate => {
          // Replacement 5: Updated Shortlist Card mapping
          html += createCard(
            candidate.candidateName,
            `
            Score: ${candidate.score}<br>
            ${candidate.reason}
            `
          );
        }
      );

      document.getElementById(
        "shortlistResult"
      ).innerHTML = html;

    } catch (error) {
      console.error(error);
    }
  });

/*
====================================
AI CHAT
====================================
*/

document
  .getElementById("askAIBtn")
  .addEventListener("click", async () => {
    try {
      const question =
        document.getElementById(
          "chatQuestion"
        ).value;

      if (!question) return;

      const response = await fetch(
        `${API_URL}/ask-ai`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            question,
            candidates,
            rankings,
            jobData
          })
        }
      );

      const data =
        await response.json();

      document.getElementById(
        "chatResponse"
      ).innerHTML = `
      <div class="chat-box">
        <div class="chat-answer">
          ${data.answer || "No Response"}
        </div>
      </div>
      `;

    } catch (error) {
      console.error(error);
    }
  });





  /*
====================================
COMPARE CANDIDATES
====================================
*/

document
  .getElementById("compareBtn")
  ?.addEventListener(
    "click",
    async () => {
      try {

        if (
          candidates.length < 2
        ) {
          alert(
            "Upload at least 2 resumes"
          );
          return;
        }

        const response =
          await fetch(
            `${API_URL}/compare-candidates`,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json"
              },
              body: JSON.stringify({
                candidateA:
                  candidates[0],
                candidateB:
                  candidates[1],
                jobData
              })
            }
          );

        const data =
          await response.json();

        document.getElementById(
          "compareResult"
        ).innerHTML = `
        <div class="result-card">
          <h3>
            Candidate Comparison
          </h3>

          <pre>
${JSON.stringify(
  data,
  null,
  2
)}
          </pre>
        </div>
        `;

      } catch (error) {
        console.error(error);
      }
    }
  );
/*



====================================
TEAM ANALYSIS
====================================
*/

document
  .getElementById("teamBtn")
  .addEventListener("click", async () => {
    try {
      const response = await fetch(
        `${API_URL}/team-analysis`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            candidates
          })
        }
      );

      const data =
        await response.json();

      document.getElementById(
        "teamResult"
      ).innerHTML = `
      <pre>
${JSON.stringify(data, null, 2)}
      </pre>
      `;

    } catch (error) {
      console.error(error);
    }
  });

/*
====================================
REPORT
====================================
*/

document
  .getElementById("reportBtn")
  .addEventListener("click", async () => {
    try {
      const response = await fetch(
        `${API_URL}/generate-report`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            jobData,
            rankings,
            hiddenGems: rankings.filter(
              r => r.hiddenGem
            ),
            interviewQuestions: []
          })
        }
      );

      const data =
        await response.json();

      document.getElementById(
        "reportResult"
      ).innerHTML = `
      <pre>
${JSON.stringify(
  data,
  null,
  2
)}
      </pre>
      `;

    } catch (error) {
      console.error(error);
    }
  });

/*
====================================
CHART
====================================
*/

function updateChart() {
  const canvas =
    document.getElementById(
      "scoreChart"
    );

  if (!canvas) return;

  if (scoreChart) {
    scoreChart.destroy();
  }

  scoreChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels: rankings.map(
        c =>
          c.candidateName ||
          c.name
      ),

      datasets: [
        {
          label:
            "Candidate Match Score",

          data: rankings.map(
            c => c.score
          )
        }
      ]
    },

    options: {
      responsive: true
    }
  });
}
