import React, { useEffect, useState } from "react";
import API from "../services/api";
import MetricForm from "../components/MetricForm";
import MetricList from "../components/MetricList";
import DecisionPanel from "../components/DecisionPanel";

const Home = () => {
  const [metrics, setMetrics] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState(null);

  const fetchMetrics = async () => {
    const { data } = await API.get("/metrics");
    setMetrics(data);
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Decision Insight Dashboard</h1>

      <MetricForm refresh={fetchMetrics} />

      <hr />

      <MetricList
        metrics={metrics}
        onSelect={(metric) => setSelectedMetric(metric)}
      />

      <DecisionPanel metric={selectedMetric} />
    </div>
  );
};

export default Home;
