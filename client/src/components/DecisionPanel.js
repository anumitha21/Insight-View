import React from "react";

const DecisionPanel = ({ metric }) => {
  if (!metric) return <p>Select a case to view decision details</p>;

  const conflict =
    metric.metricRecommendation !== metric.intuitiveJudgment;

  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
      <h3>Decision Analysis Panel</h3>

      <p><strong>Case:</strong> {metric.title}</p>
      <p><strong>Metric Recommendation:</strong> {metric.metricRecommendation}</p>
      <p><strong>Manager Intuition:</strong> {metric.intuitiveJudgment}</p>

      {conflict ? (
        <p style={{ color: "red" }}>
          ⚠ Conflict Detected Between Metrics & Intuition
        </p>
      ) : (
        <p style={{ color: "green" }}>
          ✅ Metrics and Intuition Aligned
        </p>
      )}

      <p><strong>Final Decision:</strong> {metric.finalDecision}</p>
    </div>
  );
};

export default DecisionPanel;
