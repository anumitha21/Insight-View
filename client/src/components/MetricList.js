import React from "react";

const MetricList = ({ metrics, onSelect }) => {
  return (
    <div>
      <h3>All Cases</h3>
      {metrics.map((metric) => (
        <div
          key={metric._id}
          style={{
            border: "1px solid #ccc",
            padding: "8px",
            marginBottom: "8px",
            cursor: "pointer",
          }}
          onClick={() => onSelect(metric)}
        >
          <h4>{metric.title}</h4>
          <p>Efficiency: {metric.efficiencyScore}</p>
          <p>Productivity: {metric.productivityScore}</p>
          <p>Trend: {metric.trend}</p>
        </div>
      ))}
    </div>
  );
};

export default MetricList;
