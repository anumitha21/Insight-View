/*const mongoose = require("mongoose");

const metricSchema = new mongoose.Schema({
  title: { type: String, required: true },
  efficiencyScore: Number,
  productivityScore: Number,
  trend: String,
  metricRecommendation: String,
  intuitiveJudgment: String,
  finalDecision: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Metric", metricSchema);
