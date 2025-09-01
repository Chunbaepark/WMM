import React from "react";

const WeeklySummary = ({ weeklyData }) => {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",  // ✅ 전체 카드 가운데 정렬
      }}
    >
      <h4 style={{ marginBottom: "16px", textAlign: "center" }}>🗓️ 주간 요약</h4>
      {weeklyData.map((week, index) => (
        <div
          key={index}
          style={{
            marginBottom: "10px",
            padding: "10px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            width: "150px",         // ✅ 고정 너비로
            textAlign: "left",
          }}
        >
          <strong>{week.range}</strong>
          <div>
            총 수입:{" "}
            <span style={{ color: "green" }}>
              {week.income.toLocaleString()}원
            </span>
          </div>
          <div>
            총 지출:{" "}
            <span style={{ color: "red" }}>
              {week.expense.toLocaleString()}원
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeeklySummary;
