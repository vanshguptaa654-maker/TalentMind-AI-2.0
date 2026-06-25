require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");

const {
  connectDB
} = require("./services/mongo");
const analyzeJD = require("./services/jdAnalyzer");
const analyzeResume = require("./services/resumeAnalyzer");
const rankCandidates = require("./services/rankingEngine");
const generateInterview = require("./services/interviewGenerator");
const hiddenGemDetector = require("./services/hiddenGemDetector");

const chatRecruiter = require("./services/chatRecruiter");
const candidateCompare = require("./services/candidateCompare");
const candidateInsights = require("./services/candidateInsights");
const smartShortlist = require("./services/smartShortlist");
const reportGenerator = require("./services/reportGenerator");
const teamMatchAnalyzer = require("./services/teamMatchAnalyzer");

const {
  parseFile,
  isSupportedFile,
  getFileType
} = require("./services/fileParser");

const app = express();

/*
========================================
MIDDLEWARE
========================================
*/

app.use(cors());

app.use(
  express.json({
    limit: "50mb"
  })
);

app.use(
  express.urlencoded({
    extended: true
  })
);

/*
========================================
DATABASE
========================================
*/

connectDB();

/*
========================================
MULTER CONFIG
========================================
*/

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 10 * 1024 * 1024
  }
});



/*
========================================
STATIC FILES
========================================
*/

app.use(
  express.static(
    path.join(__dirname, "frontend")
  )
);

app.get("/", (req, res) => {
  res.sendFile(
    path.join(
      __dirname,
      "frontend",
      "index.html"
    )
  );
});

/*
========================================
HEALTH
========================================
*/

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "TalentMind AI Running"
  });
});

/*
========================================
UPLOAD MULTIPLE RESUMES
========================================
*/

app.post(
  "/upload-resumes",
  upload.array("resumes", 20),
  async (req, res) => {
    try {

      const files = req.files || [];

      if (!files.length) {
        return res.status(400).json({
          success: false,
          message: "No resume files uploaded"
        });
      }

      const candidates = [];

      for (const file of files) {

        try {

          if (!isSupportedFile(file)) {
            continue;
          }

          const resumeText =
            await parseFile(file);

          if (
            !resumeText ||
            resumeText.length < 20
          ) {
            continue;
          }

          const candidate =
            await analyzeResume(
              resumeText
            );

          candidate.fileName =
            file.originalname;

          candidate.fileType =
            getFileType(file);

          candidates.push(candidate);

        } catch (error) {

          console.error(
            "Resume Processing Error:",
            error
          );
        }
      }

      return res.json({
        success: true,
        totalCandidates:
          candidates.length,
        candidates
      });

    } catch (error) {

      console.error(error);

      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
JOB DESCRIPTION ANALYSIS
========================================
*/

app.post(
  "/analyze-jd",
  async (req, res) => {
    try {
      const { jobDescription } =
        req.body;

      if (!jobDescription) {
        return res.status(400).json({
          success: false,
          message:
            "Job Description Required"
        });
      }

      const result =
        await analyzeJD(
          jobDescription
        );

      res.json({
        success: true,
        data: result
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
RESUME ANALYSIS
========================================
*/

app.post(
  "/analyze-resume",
  async (req, res) => {
    try {
      const { resumeText } =
        req.body;

      const result =
        await analyzeResume(
          resumeText
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
RANK CANDIDATES
========================================
*/

app.post(
  "/rank-candidates",
  async (req, res) => {
    try {
      const {
        jobData,
        candidates
      } = req.body;

      const result =
        await rankCandidates(
          jobData,
          candidates
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
HIDDEN GEM DETECTOR
========================================
*/

app.post(
  "/hidden-gem",
  async (req, res) => {
    try {
      const {
        candidate,
        jobData
      } = req.body;

      const result =
        await hiddenGemDetector(
          candidate,
          jobData
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
INTERVIEW GENERATOR
========================================
*/

app.post(
  "/generate-interview",
  async (req, res) => {
    try {
      const {
        candidateData,
        jobData
      } = req.body;

      const result =
        await generateInterview(
          candidateData,
          jobData
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
AI RECRUITER CHAT
========================================
*/

app.post(
  "/ask-ai",
  async (req, res) => {
    try {
      const {
        question,
        candidates,
        rankings,
        jobData
      } = req.body;

      const result =
        await chatRecruiter(
          question,
          candidates || [],
          jobData || {},
          rankings || []
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
COMPARE CANDIDATES
========================================
*/

app.post(
  "/compare-candidates",
  async (req, res) => {
    try {
      const {
        candidateA,
        candidateB,
        jobData
      } = req.body;

      const result =
        await candidateCompare(
          candidateA,
          candidateB,
          jobData
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
CANDIDATE INSIGHTS
========================================
*/

app.post(
  "/candidate-insights",
  async (req, res) => {
    try {
      const {
        candidate,
        jobData
      } = req.body;

      const result =
        await candidateInsights(
          candidate,
          jobData
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
SMART SHORTLIST
========================================
*/

app.post(
  "/shortlist",
  async (req, res) => {
    try {
      const {
        rankings,
        count
      } = req.body;

      const result =
        await smartShortlist(
          rankings,
          count || 5
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
TEAM ANALYSIS
========================================
*/

app.post(
  "/team-analysis",
  async (req, res) => {
    try {
      const { candidates } =
        req.body;

      const result =
        await teamMatchAnalyzer(
          candidates
        );

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
REPORT GENERATOR
========================================
*/

app.post(
  "/generate-report",
  async (req, res) => {
    try {
      const {
        jobData,
        rankings,
        hiddenGems,
        interviewQuestions
      } = req.body;

      const result =
        await reportGenerator({
          jobData,
          rankings,
          hiddenGems,
          interviewQuestions
        });

      res.json(result);

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

/*
========================================
DASHBOARD INFO
========================================
*/

app.get("/dashboard", (req, res) => {
  res.json({
    success: true,
    app: "TalentMind AI",
    version: "2.0"
  });
});

/*
========================================
404
========================================
*/

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

/*
========================================
START SERVER
========================================
*/

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
========================================
🚀 TalentMind AI Started
🌐 http://localhost:${PORT}
========================================
`);
});