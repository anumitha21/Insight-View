import React, { useState } from "react";
import API from "../services/api";

const MetricForm = ({ refresh }) => {
  const [formData, setFormData] = useState({
    title: "",
    efficiencyScore: "",
    productivityScore: "",
    trend: "",
    metricRecommendation: "",
    intuitiveJudgment: "",
    finalDecision: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/metrics", formData);
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Case Title" onChange={handleChange} />
      <input name="efficiencyScore" placeholder="Efficiency Score" onChange={handleChange} />
      <input name="productivityScore" placeholder="Productivity Score" onChange={handleChange} />
      <input name="trend" placeholder="Trend (Improving/Stable/Declining)" onChange={handleChange} />
      <input name="metricRecommendation" placeholder="Metric Suggestion" onChange={handleChange} />
      <input name="intuitiveJudgment" placeholder="Manager Intuition" onChange={handleChange} />
      <input name="finalDecision" placeholder="Final Decision" onChange={handleChange} />
      <button type="submit">Add Case</button>
    </form>
  );
};

export default MetricForm;
