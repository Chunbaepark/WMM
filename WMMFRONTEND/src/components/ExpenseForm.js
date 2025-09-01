import React, { useState } from "react";
import axios from "axios";

const ExpenseForm = ({ onSuccess, setMessage }) => {
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    memo: "",
    type: "EXPENSE",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeClick = (type) => {
    setForm((prev) => ({
      ...prev,
      type,
      category: type === "INCOME" ? "" : prev.category,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/expenses", form, {
        withCredentials: true,
      });
      onSuccess();
      setForm({ date: "", amount: "", category: "", memo: "", type: "EXPENSE" });
      setMessage("✅ 등록 성공!");
      window.location.reload();
    } catch (err) {
      console.error("❌ 등록 실패", err);
      setMessage("❌ 등록 실패: " + (err.response?.data || "서버 오류"));
    }
  };

  // ✅ 모든 인풋/셀렉트 박스에 동일하게 적용
  const unifiedInputStyle = {
    width: "100%",                 // 셀렉트 박스 기준
    marginBottom: "14px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",       // ✅ 필수: width 계산 정확히 맞춤
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#d63384",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  };

  const typeTabStyle = (type) => ({
    flex: 1,
    padding: "12px",
    backgroundColor: form.type === type ? "#d63384" : "#f1f1f1",
    color: form.type === type ? "white" : "#333",
    border: "1px solid #ccc",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: "15px",
  });

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "40px",
        backgroundColor: "#fff",
        borderRadius: "16px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "25px", fontSize: "22px" }}>
        {form.type === "EXPENSE" ? "➖ 지출 등록" : "➕ 수입 등록"}
      </h2>

      {/* 수입/지출 선택 탭 */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
        <div style={typeTabStyle("EXPENSE")} onClick={() => handleTypeClick("EXPENSE")}>
          지출
        </div>
        <div style={typeTabStyle("INCOME")} onClick={() => handleTypeClick("INCOME")}>
          수입
        </div>
      </div>

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        style={unifiedInputStyle} // ✅ 적용
        required
      />
      <input
        type="number"
        name="amount"
        placeholder="금액"
        value={form.amount}
        onChange={handleChange}
        style={unifiedInputStyle} // ✅ 적용
        required
      />

      {form.type === "EXPENSE" && (
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          style={unifiedInputStyle} // ✅ 적용
          required
        >
          <option value="">카테고리 선택</option>
          <option value="식비">🍽 식비</option>
          <option value="교통">🚇 교통</option>
          <option value="생활">🧻 생활</option>
          <option value="문화">🎬 문화</option>
          <option value="의료">💊 의료</option>
          <option value="기타">📦 기타</option>
        </select>
      )}

      <input
        type="text"
        name="memo"
        placeholder="메모"
        value={form.memo}
        onChange={handleChange}
        style={unifiedInputStyle} // ✅ 적용
      />

      <button type="submit" style={buttonStyle}>
        {form.type === "EXPENSE" ? "지출 등록" : "수입 등록"}
      </button>
    </form>
  );
};

export default ExpenseForm;
