const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Temporary in-memory storage
let metrics = [];

// GET all metrics
app.get("/api/metrics", (req, res) => {
  res.json(metrics);
});

// POST new metric
app.post("/api/metrics", (req, res) => {
  const newMetric = {
    ...req.body,
    _id: Date.now().toString(),
  };

  metrics.push(newMetric);
  res.status(201).json(newMetric);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
