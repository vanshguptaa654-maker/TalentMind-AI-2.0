const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log(
      "✅ MongoDB Connected Successfully"
    );
  } catch (error) {
    console.error(
      "❌ MongoDB Connection Failed:",
      error.message
    );

    process.exit(1);
  }
}

/*
=====================================
Candidate Schema
=====================================
*/

const CandidateSchema =
  new mongoose.Schema({
    name: String,

    email: String,

    phone: String,

    summary: String,

    skills: {
      type: [String],
      default: []
    },

    experienceYears: {
      type: Number,
      default: 0
    },

    projects: {
      type: [String],
      default: []
    },

    certifications: {
      type: [String],
      default: []
    },

    score: {
      type: Number,
      default: 0
    },

    hiddenGem: {
      type: Boolean,
      default: false
    },

    recommendation: {
      type: String,
      default: "Pending"
    },

    insights: {
      strengths: [String],
      risks: [String],
      potential: String,
      recommendation: String
    },

    uploadedAt: {
      type: Date,
      default: Date.now
    }
  });

const Candidate =
  mongoose.models.Candidate ||
  mongoose.model(
    "Candidate",
    CandidateSchema
  );

module.exports = {
  connectDB,
  Candidate
};