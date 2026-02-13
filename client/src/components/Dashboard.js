import React, { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [metrics, setMetrics] = useState([]);

  const fetchData = async () => {
    const { data } = await API.get("/metrics");
    setMetrics(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>Decision Dashboard</h2>
      {metrics.map((m) => (
        <div key={m._id}>
          <h4>{m.title}</h4>
          <p>Efficiency: {m.efficiencyScore}</p>
          <p>Productivity: {m.productivityScore}</p>
          <p>Trend: {m.trend}</p>
          <p>Metric Suggestion: {m.metricRecommendation}</p>
          <p>Intuition: {m.intuitiveJudgment}</p>
          <p>Final Decision: {m.finalDecision}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
