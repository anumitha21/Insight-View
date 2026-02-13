const express = require("express");
const router = express.Router();
const {
  createMetric,
  getMetrics,
} = require("../controllers/metricController");

router.post("/", createMetric);
router.get("/", getMetrics);

module.exports = router;
