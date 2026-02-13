const Metric = require("../models/Metric");

exports.createMetric = async (req, res) => {
  try {
    const metric = await Metric.create(req.body);
    res.status(201).json(metric);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getMetrics = async (req, res) => {
  try {
    const metrics = await Metric.find().sort({ createdAt: -1 });
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
