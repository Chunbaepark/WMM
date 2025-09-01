import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ navigate 추가

const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const CalendarListPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [netTotal, setNetTotal] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [visibleCount, setVisibleCount] = useState(10);
  const navigate = useNavigate(); // ✅

  const fetchExpenses = async (filters = {}) => {
    try {
      const res = await axios.get("http://localhost:8080/api/expenses", {
        params: filters,
        withCredentials: true,
      });
      const data = res.data;
      setExpenses(data);
      calculateTotals(data);
    } catch (e) {
      console.error("❌ 지출 불러오기 실패", e);
    }
  };

  const calculateTotals = (data) => {
    let income = 0;
    let expense = 0;
    for (const e of data) {
      if (e.type === "INCOME") income += e.amount;
      else if (e.type === "EXPENSE") expense += e.amount;
    }
    setTotalIncome(income);
    setTotalExpense(expense);
    setNetTotal(income + expense);
  };

  const handleFilter = (e) => {
    e.preventDefault();
    setVisibleCount(10);
    const filters = {
      ...(category && { category }),
      ...(type && { type }),
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    };
    if (!startDate && !endDate && selectedMonth) {
      const [year, month] = selectedMonth.split("-");
      const firstDay = `${year}-${month}-01`;
      const lastDay = new Date(year, Number(month), 0).toISOString().split("T")[0];
      filters.startDate = firstDay;
      filters.endDate = lastDay;
    }
    fetchExpenses(filters);
  };

  const handleReset = () => {
    setCategory("");
    setType("");
    setStartDate("");
    setEndDate("");
    setSelectedMonth(getCurrentMonth());
    setExpenses([]);
    setTotalIncome(0);
    setTotalExpense(0);
    setNetTotal(0);
    setVisibleCount(10);
  };

  const generateMonthOptions = () => {
    const now = new Date();
    const year = now.getFullYear();
    return Array.from({ length: 12 }, (_, i) => {
      const value = `${year}-${String(i + 1).padStart(2, "0")}`;
      const label = `${year}년 ${i + 1}월`;
      return { value, label };
    });
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "30px" }}>
      {/* ✅ 오른쪽 상단 캘린더 이동 버튼 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ margin: 0 }}>📋 필터별 지출/수입 내역</h2>
        <button
          onClick={() => navigate("/calendar")}
          style={{
            backgroundColor: "#e83e8c",
            color: "white",
            padding: "8px 20px",
            borderRadius: "6px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          📅
        </button>
      </div>

      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={{ flex: 2, backgroundColor: "#fff", border: "1px solid #ddd", padding: "24px", borderRadius: "12px" }}>
          <form onSubmit={handleFilter}>
            <table style={{ width: "100%", fontSize: "14px", borderSpacing: "14px" }}>
              <tbody>
                <tr>
                  <td style={{ textAlign: "right", fontWeight: "bold", width: "90px" }}>월 선택</td>
                  <td>
                    <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}
                      style={{ padding: "10px", borderRadius: "8px", width: "100%", border: "1px solid #ccc" }}>
                      {generateMonthOptions().map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right", fontWeight: "bold" }}>카테고리</td>
                  <td>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}
                      style={{ padding: "10px", borderRadius: "8px", width: "100%", border: "1px solid #ccc" }}>
                      <option value="">전체 카테고리</option>
                      <option value="식비">🍽 식비</option>
                      <option value="교통">🚇 교통</option>
                      <option value="생활">🧻 생활</option>
                      <option value="문화">🎬 문화</option>
                      <option value="의료">💊 의료</option>
                      <option value="기타">📦 기타</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right", fontWeight: "bold" }}>유형</td>
                  <td>
                    <select value={type} onChange={(e) => setType(e.target.value)}
                      style={{ padding: "10px", borderRadius: "8px", width: "100%", border: "1px solid #ccc" }}>
                      <option value="">전체</option>
                      <option value="EXPENSE">지출</option>
                      <option value="INCOME">수입</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right", fontWeight: "bold" }}>시작 날짜</td>
                  <td><input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                    style={{ padding: "10px", borderRadius: "8px", width: "100%", border: "1px solid #ccc" }} /></td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right", fontWeight: "bold" }}>종료 날짜</td>
                  <td><input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
                    style={{ padding: "10px", borderRadius: "8px", width: "100%", border: "1px solid #ccc" }} /></td>
                </tr>
                <tr>
                  <td colSpan="2" style={{ textAlign: "center" }}>
                    <button type="submit" style={{ padding: "10px 20px", borderRadius: "6px", backgroundColor: "#0d6efd", color: "white", fontWeight: "bold", marginRight: "10px" }}>🔍 검색</button>
                    <button type="button" onClick={handleReset} style={{ padding: "10px 20px", borderRadius: "6px", backgroundColor: "#6c757d", color: "white", fontWeight: "bold" }}>🔄 초기화</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </form>
        </div>

        <div style={{
          flex: 1,
          backgroundColor: "#fff",
          border: "1px solid #ddd",
          padding: "30px 20px",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
          fontSize: "16px",
          fontWeight: "bold"
        }}>
          <p style={{ margin: "8px 0" }}>총 수입: <span style={{ color: "#198754" }}>{totalIncome.toLocaleString()}원</span></p>
          <p style={{ margin: "8px 0" }}>총 지출: <span style={{ color: "#dc3545" }}>{totalExpense.toLocaleString()}원</span></p>
          <p style={{ margin: "8px 0" }}>순 합계: <span style={{ color: netTotal >= 0 ? "#0d6efd" : "#dc3545" }}>{netTotal.toLocaleString()}원</span></p>
        </div>
      </div>

      <div style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "12px", border: "1px solid #ddd" }}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {expenses.length === 0 ? (
            <li style={{ padding: "10px", textAlign: "center", color: "#888" }}>해당 조건의 지출/수입 내역이 없습니다.</li>
          ) : (
            expenses.slice(0, visibleCount).map((item, idx) => (
              <li key={idx} style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}>
                {item.type === "EXPENSE" ? "💸" : "💰"} {item.category && `${item.category} - `}
                {item.amount.toLocaleString()}원 | 📝 {item.memo} | 📅 {item.date}
              </li>
            ))
          )}
        </ul>

        {visibleCount < expenses.length && (
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button onClick={() => setVisibleCount(visibleCount + 10)}
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                backgroundColor: "#e83e8c",
                color: "white",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
                border: "none"
              }}>
              ➕ 더보기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarListPage;
