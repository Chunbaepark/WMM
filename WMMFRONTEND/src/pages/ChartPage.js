import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import "../App.css";

const ChartPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/expenses", { withCredentials: true })
      .then((res) => setExpenses(res.data))
      .catch((err) => console.error("불러오기 실패", err));
  }, []);

  const filteredByMonth = expenses.filter(
    (e) =>
      e.date &&
      typeof e.amount === "number" &&
      e.date.startsWith(selectedMonth)
  );

  const typeChartData = [
    {
      type: "수입",
      total: filteredByMonth
        .filter((e) => e.type === "INCOME")
        .reduce((acc, cur) => acc + cur.amount, 0),
    },
    {
      type: "지출",
      total: filteredByMonth
        .filter((e) => e.type === "EXPENSE")
        .reduce((acc, cur) => acc + Math.abs(cur.amount), 0),
    },
  ];

  const categoryMap = {};
  filteredByMonth.forEach((e) => {
    if (e.type === "EXPENSE") {
      const key = e.category || "기타";
      categoryMap[key] = (categoryMap[key] || 0) + Math.abs(e.amount);
    }
  });
  const categoryChart = Object.entries(categoryMap).map(([name, total]) => ({
    name,
    total,
  }));

  const availableMonths = Array.from(
    new Set(
      expenses
        .map((e) => e.date?.slice(0, 7))
        .filter(Boolean)
    )
  ).sort();

  const barColors = [
    "#ff6384", "#36a2eb", "#cc65fe", "#ffce56",
    "#00c49f", "#ff7f50", "#a0522d", "#6495ed", "#ffa07a", "#20b2aa"
  ];

  // ✅ 날짜 기준 정보 세팅
  const today = new Date();
  const yyyyMM = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  const dd = today.getDate();

  const thisMonth = yyyyMM(today);
  const lastMonthDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastMonth = yyyyMM(lastMonthDate);

  // ✅ 지난달 전체 지출 (1~말일)
  const lastMonthFullSpending = expenses
    .filter(
      (e) => e.type === "EXPENSE" && e.date?.startsWith(lastMonth)
    )
    .reduce((acc, cur) => acc + Math.abs(cur.amount), 0);

  // ✅ 지난달(1~오늘) / 이번달(1~오늘)
  const compareSpending = (month, endDay) =>
    expenses
      .filter((e) => {
        const [y, m, d] = e.date.split("-").map(Number);
        return (
          `${y}-${String(m).padStart(2, "0")}` === month &&
          e.type === "EXPENSE" &&
          d >= 1 &&
          d <= endDay
        );
      })
      .reduce((acc, cur) => acc + Math.abs(cur.amount), 0);

  const thisMonthSpending = compareSpending(thisMonth, dd);
  const lastMonthSpending = compareSpending(lastMonth, dd);
  const difference = thisMonthSpending - lastMonthSpending;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        📊 {selectedMonth} 수입/지출 분석
      </h2>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            fontSize: "16px",
            border: "1px solid #ccc",
          }}
        >
          {availableMonths.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* ✅ 비교 문구 영역 */}
      <div
        style={{
          background: "#fff8f0",
          padding: "20px",
          marginBottom: "30px",
          borderRadius: "10px",
          textAlign: "center",
          fontSize: "18px",
          fontWeight: "bold",
          lineHeight: "1.6",
        }}
      >
        <p>
          지난달 전체 지출: {lastMonthFullSpending.toLocaleString()}원
        </p>
        <p>
          지난달(1일~{dd}일): {lastMonthSpending.toLocaleString()}원, 이번달은 지난달보다{" "}
          <span style={{ color: difference > 0 ? "red" : "green" }}>
            {Math.abs(difference).toLocaleString()}원{" "}
            {difference > 0 ? "더" : "덜"} 썼어요!
          </span>
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div
          style={{
            flex: "1 1 45%",
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "15px" }}>💰 수입 / 💸 지출</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={typeChartData}>
              <XAxis dataKey="type" />
              <YAxis tickFormatter={(v) => `${(v / 10000).toFixed(0)}만`} />
              <Tooltip formatter={(v) => `${v.toLocaleString()}원`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="total"
                name="금액"
                stroke="#8884d8"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            flex: "1 1 45%",
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "15px" }}>📂 카테고리별 지출</h3>
          {categoryChart.length === 0 ? (
            <p>{selectedMonth}에 해당하는 카테고리 지출이 없습니다.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryChart}>
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(v) => `${(v / 10000).toFixed(0)}만`} />
                <Tooltip formatter={(v) => `${v.toLocaleString()}원`} />
                <Legend />
                <Bar dataKey="total" name="지출">
                  {categoryChart.map((_, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={barColors[idx % barColors.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChartPage;
