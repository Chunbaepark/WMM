import React from "react";
import ExpenseForm from "../components/ExpenseForm";
import "../App.css";

const ExpensePage = () => {
  return (
    <div
      style={{
        display: "flex",              // ✅ Flexbox 사용
        justifyContent: "center",     // ✅ 가로 중앙
        alignItems: "center",         // ✅ 세로 중앙
        minHeight: "100vh",           // ✅ 화면 전체 높이
        backgroundColor: "#f9f9f9",   // (선택) 배경색
        padding: "20px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "500px" }}>
        <ExpenseForm
          onSuccess={() => console.log("등록 완료")}
          setMessage={() => {}}
        />
      </div>
    </div>
  );
};

export default ExpensePage;
