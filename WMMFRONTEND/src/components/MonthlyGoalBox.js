import React, { useEffect } from "react";
import axios from "axios";

const MonthlyGoalBox = ({
  currentMonth,
  goalInput,
  setGoalInput,
  monthlyExpenseTotal,
}) => {
  // 🔹 목표 불러오기 (DB에서 GET)
  useEffect(() => {
    const fetchGoal = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/goals", {
          params: { monthKey: currentMonth },
          withCredentials: true,
        });
        setGoalInput(res.data.toString()); // 숫자를 문자열로 세팅
      } catch (e) {
        console.error("❌ 목표 불러오기 실패", e);
      }
    };

    if (currentMonth) fetchGoal();
  }, [currentMonth]);

  // 🔹 목표 저장 (DB에 POST)
  const handleGoalSave = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/goals",
        {
          monthKey: currentMonth,
          goalAmount: Number(goalInput),
        },
        { withCredentials: true }
      );
      alert("✅ 목표가 저장되었습니다!");
    } catch (e) {
      console.error("❌ 목표 저장 실패", e);
      alert("⚠️ 저장에 실패했습니다.");
    }
  };

  return (
    <div style={{ flex: 2 }}>
      <div
        style={{
          backgroundColor: "#f7f7f7",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          marginBottom: "25px",
        }}
      >
        <h3>🎯 {currentMonth} 목표 지출 설정</h3>
        <input
          type="number"
          value={goalInput}
          onChange={(e) => setGoalInput(e.target.value)}
          placeholder="목표 금액 입력"
          style={{
            padding: "8px",
            width: "100%",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleGoalSave}
          style={{
            padding: "10px 16px",
            backgroundColor: "#0d6efd",
            color: "white",
            fontWeight: "bold",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          💾 저장
        </button>

        <div style={{ marginTop: "20px", fontSize: "14px" }}>
          ✅ 이번 달 총 지출:{" "}
          <span style={{ color: "#dc3545", fontWeight: "bold" }}>
            {monthlyExpenseTotal.toLocaleString()}원
          </span>
          <br />
          🎯 목표 금액:{" "}
          <span style={{ color: "#0d6efd", fontWeight: "bold" }}>
            {Number(goalInput).toLocaleString()}원
          </span>
          <br />
          {goalInput && monthlyExpenseTotal > Number(goalInput) ? (
            <span style={{ color: "#dc3545", fontWeight: "bold" }}>
              ⚠️ 목표 초과!
            </span>
          ) : (
            <span style={{ color: "#198754", fontWeight: "bold" }}>
              🟢 목표 이내입니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MonthlyGoalBox;