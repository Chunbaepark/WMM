import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../App.css";
import ExpenseForm from "../components/ExpenseForm";

const ExpenseDetailPage = () => {
  const { date } = useParams();
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ amount: "", category: "", memo: "", date: "", type: "EXPENSE" });
  const [message, setMessage] = useState("");
  const [goalInput, setGoalInput] = useState("0");
  const [goal, setGoal] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    fetchExpenses();
    fetchUser();
  }, [date]);

  useEffect(() => {
    if (userId) {
      const storedGoal = localStorage.getItem(`goal_${userId}_${date}`);
      if (storedGoal) {
        setGoal(parseInt(storedGoal));
        setGoalInput(storedGoal);
      }
    }
  }, [userId, date]);

  useEffect(() => {
    let income = 0;
    let expense = 0;
    for (const e of expenses) {
      if (e.type === "INCOME") income += e.amount;
      else if (e.type === "EXPENSE") expense += e.amount;
    }
    setTotalIncome(income);
    setTotalExpense(expense);
  }, [expenses]);

  const fetchUser = () => {
    axios
      .get("http://localhost:8080/api/users/me", { withCredentials: true })
      .then((res) => setUserId(res.data.id))
      .catch((err) => {
        const msg = err.response?.data?.message || "❌ 사용자 정보 조회 실패";
        setMessage(msg);
      });
  };

  const fetchExpenses = () => {
    axios
      .get(`http://localhost:8080/api/expenses?date=${date}`, { withCredentials: true })
      .then((res) => setExpenses(res.data))
      .catch((err) => {
        const msg = err.response?.data?.message || "❌ 날짜별 지출 조회 실패";
        setMessage(msg);
      });
  };

  const handleEditClick = (expense) => {
    setEditingId(expense.id);
    setEditForm({ ...expense });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:8080/api/expenses/${editingId}`, editForm, { withCredentials: true })
      .then(() => {
        setEditingId(null);
        setMessage("✅ 수정 완료");
        fetchExpenses();
      })
      .catch((err) => {
        const msg = err.response?.data?.message || "❌ 수정 실패";
        setMessage(msg);
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    axios
      .delete(`http://localhost:8080/api/expenses/${id}`, { withCredentials: true })
      .then(() => {
        setMessage("🗑️ 삭제 완료");
        fetchExpenses();
      })
      .catch((err) => {
        const msg = err.response?.data?.message || "❌ 삭제 실패";
        setMessage(msg);
      });
  };

  const handleSetGoal = () => {
    const parsed = parseInt(goalInput);
    if (!isNaN(parsed) && userId) {
      setGoal(parsed);
      localStorage.setItem(`goal_${userId}_${date}`, parsed.toString());
      setMessage("🎯 목표 지출 저장 완료");
    } else {
      setMessage("❌ 숫자를 입력하거나 로그인 상태를 확인해주세요.");
    }
  };

  const inputStyle = {
    width: "100%",
    marginBottom: "10px",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
  };

  const smallButtonStyle = {
    padding: "6px 10px",
    fontSize: "13px",
    width: "auto",
    borderRadius: "4px",
    cursor: "pointer",
    color: "#fff",
    border: "none",
    fontWeight: "bold",
  };

  const getKoreanDate = (dateStr) => {
    const [y, m, d] = dateStr.split("-");
    return `📅 ${y}년 ${parseInt(m)}월 ${parseInt(d)}일`;
  };

  return (
    <div style={{ display: "flex", gap: "30px", padding: "30px", justifyContent: "center" }}>
      {/* 왼쪽: 내역 + 목표 */}
      <div style={{ flex: 1, maxWidth: "600px" }}>
        <h2 style={{ textAlign: "center" }}>{getKoreanDate(date)} 지출 내역</h2>

        <div style={{ marginBottom: "20px" }}>
          <h3>🎯 목표 지출 설정</h3>
          <input type="text" value={goalInput} onChange={(e) => setGoalInput(e.target.value)} placeholder="목표 금액" style={inputStyle} />
          <button onClick={handleSetGoal} style={{ ...inputStyle, backgroundColor: "#d63384", color: "white", fontWeight: "bold" }}>목표 저장</button>

          <p style={{ fontWeight: "bold" }}>
            총 수입: {totalIncome >= 0 ? "+" : ""}{totalIncome.toLocaleString()}원<br />
            총 지출: {totalExpense.toLocaleString()}원<br />
            총 금액: {(totalIncome + totalExpense).toLocaleString()}원
          </p>

          <p style={{ color: Math.abs(totalExpense) > goal ? "red" : "green", fontWeight: "bold" }}>
            지출 {Math.abs(totalExpense).toLocaleString()}원 / 목표 {goal.toLocaleString()}원 {Math.abs(totalExpense) > goal ? "🔥 초과!" : "✅ 목표 이내"}
          </p>
        </div>

        <ul>
          {expenses.length === 0 ? (
            <p>이 날의 지출이 없습니다.</p>
          ) : (
            expenses.map((e) =>
              editingId === e.id ? (
                <li key={e.id} style={{ marginBottom: "10px" }}>
                  <input type="number" name="amount" value={editForm.amount} onChange={handleEditChange} style={inputStyle} />
                  <select name="category" value={editForm.category} onChange={handleEditChange} style={inputStyle}>
                    <option value="">카테고리 선택</option>
                    <option value="식비">🍽 식비</option>
                    <option value="교통">🚇 교통</option>
                    <option value="생활">🧻 생활</option>
                    <option value="문화">🎬 문화</option>
                    <option value="의료">💊 의료</option>
                    <option value="기타">📦 기타</option>
                  </select>
                  <select name="type" value={editForm.type} onChange={handleEditChange} style={inputStyle}>
                    <option value="EXPENSE">지출</option>
                    <option value="INCOME">수입</option>
                  </select>
                  <input type="text" name="memo" value={editForm.memo} onChange={handleEditChange} style={inputStyle} />
                  <input type="date" name="date" value={editForm.date} onChange={handleEditChange} style={inputStyle} />
                  <button onClick={handleUpdate} style={{ ...smallButtonStyle, backgroundColor: "#28a745", marginRight: "5px" }}>💾 저장</button>
                  <button onClick={() => setEditingId(null)} style={{ ...smallButtonStyle, backgroundColor: "#6c757d" }}>❌ 취소</button>
                </li>
              ) : (
                <li key={e.id} style={{ marginBottom: "10px" }}>
                  {e.type === "INCOME" ? "💰" : "💸"}{" "}
                  {e.amount.toLocaleString()}원 / {e.category} / {e.memo}
                  <div style={{ marginTop: "5px", display: "flex", gap: "6px" }}>
                    <button onClick={() => handleEditClick(e)} style={{ ...smallButtonStyle, backgroundColor: "#ffc107" }}>✏️ 수정</button>
                    <button onClick={() => handleDelete(e.id)} style={{ ...smallButtonStyle, backgroundColor: "#dc3545" }}>🗑️ 삭제</button>
                  </div>
                </li>
              )
            )
          )}
        </ul>
      </div>

      {/* 오른쪽: 등록폼 */}
      <div style={{ flex: 1, maxWidth: "400px", marginTop: "120px" }}> {/* 🔧 수정됨 */}
        {/* <h3 style={{ textAlign: "center" }}>새 지출/수입 등록</h3> */} {/* 🔧 삭제됨 */}
        <ExpenseForm onSuccess={fetchExpenses} setMessage={setMessage} />
        <p style={{ marginTop: "10px", fontWeight: "bold" }}>
          {typeof message === "object" ? JSON.stringify(message) : message}
        </p>
      </div>
    </div>
  );
};

export default ExpenseDetailPage;
