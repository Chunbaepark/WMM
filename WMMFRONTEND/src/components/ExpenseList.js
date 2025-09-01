import React, { useState } from "react";

const ExpenseList = ({ expenses, onUpdate, setMessage }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    memo: "",
  });

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/expenses/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      setMessage("✅ 삭제 성공");
      onUpdate(); // 🔧 props로 받은 함수로 새로고침
    } catch (err) {
      setMessage("❌ 삭제 실패");
    }
  };

  const startEdit = (exp) => {
    setEditingId(exp.id);
    setForm({
      date: exp.date,
      amount: exp.amount,
      category: exp.category,
      memo: exp.memo,
    });
  };

  const saveEdit = async () => {
    try {
      await fetch(`http://localhost:8080/api/expenses/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(form),
      });
      setEditingId(null);
      setMessage("✅ 수정 성공");
      onUpdate(); // 🔧 수정 후 목록 새로고침
    } catch (err) {
      setMessage("❌ 수정 실패");
    }
  };

  const inputStyle = {
    width: "100%",
    marginBottom: "8px",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
  };

  const buttonStyle = {
    padding: "8px 12px",
    backgroundColor: "#d63384",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
    marginRight: "8px",
  };

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto" }}>
      <ul>
        {expenses.map((exp) => {
          const isIncome = exp.type === "INCOME";
          const bgColor = isIncome ? "#e9fbe9" : "#f7f7f7";
          const icon = isIncome ? "💵" : "💸";
          const label = isIncome ? "(수입)" : "(지출)";

          return (
            <li
              key={exp.id}
              style={{
                marginBottom: "10px",
                backgroundColor: bgColor,
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "6px",
                listStyle: "none",
              }}
            >
              {editingId === exp.id ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    style={inputStyle}
                  />
                  <input
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    placeholder="금액"
                    style={inputStyle}
                  />
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="">카테고리 선택</option>
                    <option value="식비">🍽 식비</option>
                    <option value="교통">🚇 교통</option>
                    <option value="생활">🧻 생활</option>
                    <option value="문화">🎬 문화</option>
                    <option value="의료">💊 의료</option>
                    <option value="기타">📦 기타</option>
                  </select>
                  <textarea
                    value={form.memo}
                    onChange={(e) => setForm({ ...form, memo: e.target.value })}
                    rows={3}
                    placeholder="메모"
                    style={{ ...inputStyle, resize: "none" }}
                  />
                  <div style={{ marginTop: "6px" }}>
                    <button onClick={saveEdit} style={{ ...buttonStyle, backgroundColor: "#28a745" }}>
                      💾 저장
                    </button>
                    <button onClick={() => setEditingId(null)} style={{ ...buttonStyle, backgroundColor: "#6c757d" }}>
                      ❌ 취소
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <strong>{label}</strong><br />
                  📅 {exp.date} | {icon} {exp.amount.toLocaleString()}원 | 📂 {exp.category} | 📝 {exp.memo}
                  <div style={{ marginTop: "6px" }}>
                    <button onClick={() => startEdit(exp)} style={buttonStyle}>
                      ✏ 수정
                    </button>
                    <button onClick={() => handleDelete(exp.id)} style={{ ...buttonStyle, backgroundColor: "#dc3545" }}>
                      🗑 삭제
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ExpenseList;
