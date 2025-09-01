import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";

const ExpenseChart = ({ data, title }) => {
  return (
    <div style={{ width: "100%", height: 300, marginBottom: "40px" }}>
      <h3 style={{ textAlign: "center" }}>{title}</h3>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="amount" fill="#8884d8" name="지출 금액" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;