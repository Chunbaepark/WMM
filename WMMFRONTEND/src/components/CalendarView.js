import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useNavigate } from "react-router-dom";

const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const CalendarView = () => {
  const [events, setEvents] = useState([]);
  const [monthlyExpenseTotal, setMonthlyExpenseTotal] = useState(0);
  const [goalInput, setGoalInput] = useState("");
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth());
  const [userId, setUserId] = useState(null);
  const [tooltipFlags, setTooltipFlags] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/api/users/me", { withCredentials: true })
      .then((res) => setUserId(res.data.id))
      .catch((err) => console.error("❌ 사용자 정보 불러오기 실패", err));
  }, []);

  useEffect(() => {
    if (!userId || !currentMonth) return;

    const fetchGoal = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/goals", {
          params: { monthKey: currentMonth },
          withCredentials: true,
        });
        setGoalInput(res.data.toString());
      } catch (e) {
        console.error("❌ 목표 불러오기 실패", e);
      }
    };

    fetchGoal();
  }, [userId, currentMonth]);

  const handleGoalSave = async () => {
    if (!userId) return;

    try {
      await axios.post("http://localhost:8080/api/goals", {
        monthKey: currentMonth,
        goalAmount: Number(goalInput),
      }, { withCredentials: true });

      alert("✅ 목표가 저장되었습니다!");
    } catch (e) {
      console.error("❌ 목표 저장 실패", e);
      alert("⚠️ 저장 실패");
    }
  };

  useEffect(() => {
    axios.get("http://localhost:8080/api/expenses", { withCredentials: true })
      .then((res) => {
        const data = res.data;
        const incomeEvents = groupByType(data, "INCOME");
        const expenseEvents = groupByType(data, "EXPENSE");

        const formatted = [
          ...Object.entries(incomeEvents).map(([date, total]) => ({
            title: `+${total.toLocaleString()}원`,
            date,
            backgroundColor: "#27ae60",
            textColor: "#fff",
          })),
          ...Object.entries(expenseEvents).map(([date, total]) => ({
            title: `-${Math.abs(total).toLocaleString()}원`,
            date,
            backgroundColor: "#e74c3c",
            textColor: "#fff",
          })),
        ];

        const tooltipMap = {};
        const tooltipIconMap = {};
        const allSaturdays = new Set();

        data.forEach(({ date }) => {
          const d = new Date(date);
          const saturday = new Date(d);
          saturday.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
          allSaturdays.add(saturday.toISOString().split("T")[0]);
        });

        const calendarStart = new Date(`${currentMonth}-01`);
        const calendarEnd = new Date(calendarStart.getFullYear(), calendarStart.getMonth() + 1, 0);
        const temp = new Date(calendarStart);
        while (temp <= calendarEnd) {
          if (temp.getDay() === 6) {
            allSaturdays.add(temp.toISOString().split("T")[0]);
          }
          temp.setDate(temp.getDate() + 1);
        }

        const weeklySums = {};
        allSaturdays.forEach((saturday) => {
          weeklySums[saturday] = 0;
        });

        Object.entries(expenseEvents).forEach(([date, amount]) => {
          const d = new Date(date);
          const saturday = new Date(d);
          saturday.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
          const key = saturday.toISOString().split("T")[0];
          weeklySums[key] += amount;
        });

        Object.entries(weeklySums).forEach(([date, total]) => {
          tooltipMap[date] = [`주간 총 지출: -${Math.abs(total).toLocaleString()}원`];

          formatted.push({
            title: "💬",
            date,
            color: "transparent",
            textColor: "#999",
            extendedProps: {
              tooltip: tooltipMap[date].join("\n"),
            },
          });

          const day = new Date(date).getDay();
          if (day === 6) {
            tooltipIconMap[date] = true;
          }
        });

        const totalExpense = Object.entries(expenseEvents)
          .filter(([date]) => date.startsWith(currentMonth))
          .reduce((sum, [, amount]) => sum + amount, 0);

        setEvents(formatted);
        setMonthlyExpenseTotal(totalExpense);
        setTooltipFlags(tooltipIconMap);
      })
      .catch((err) => console.error("❌ 지출 불러오기 실패", err));
  }, [currentMonth]);

  const groupByType = (expenses, type) => {
    return expenses
      .filter((e) => e.type === type)
      .reduce((acc, { date, amount }) => {
        acc[date] = (acc[date] || 0) + amount;
        return acc;
      }, {});
  };

  const handleDateClick = (info) => {
    navigate(`/expense/${info.dateStr}`);
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0px 30px 30px" }}>
      <h2 style={{ fontSize: "40px", textAlign: "center", marginBottom: "10px" }}>📆 지출 달력</h2>

      <div style={{ textAlign: "right", marginBottom: "10px" }}>
        <button
          onClick={() => navigate("/calendar/list")}
          style={{
            backgroundColor: "#e83e8c",
            color: "white",
            padding: "8px 20px",
            borderRadius: "6px",
            border: "none",
            fontWeight: "bold",
          }}
        >
          📋
        </button>
      </div>

      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: "-280px",
            top: "0",
            width: "180px",
            backgroundColor: "#f7c6d4",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
            🎯 {currentMonth} 목표 지출
          </h3>
          <input
            type="number"
            value={goalInput}
            onChange={(e) => setGoalInput(e.target.value)}
            placeholder="금액 입력"
            style={{
              padding: "8px",
              width: "100%",
              marginBottom: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              boxSizing: "border-box",
            }}
          />
          <button
            onClick={handleGoalSave}
            style={{
              padding: "8px 12px",
              backgroundColor: "#0d6efd",
              color: "#fff",
              fontWeight: "bold",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            💾 저장
          </button>
          <div style={{ marginTop: "20px", fontSize: "14px" }}>
            총 지출:{" "}
            <span style={{ color: "#dc3545", fontWeight: "bold" }}>
              -{monthlyExpenseTotal.toLocaleString()}원
            </span>
            <br />
            목표 금액:{" "}
            <span style={{ color: "#0d6efd", fontWeight: "bold" }}>
              {Number(goalInput).toLocaleString()}원
            </span>
            <br />
            {goalInput && monthlyExpenseTotal > Number(goalInput) ? (
              <span style={{ color: "#dc3545", fontWeight: "bold" }}>⚠️ 초과</span>
            ) : (
              <span style={{ color: "#198754", fontWeight: "bold" }}>🟢 이내</span>
            )}
          </div>
        </div>

        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          dateClick={handleDateClick}
          height="auto"
          contentHeight="auto"
          dayCellContent={(arg) => {
            const dateStr = arg.date.toISOString().split("T")[0];
            const isSaturday = arg.date.getDay() === 6;

            return (
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                {isSaturday && tooltipFlags[dateStr] && (
                  <span style={{
                    fontSize: "12px",
                    color: "#e67e22",
                    marginRight: "4px",
                    marginLeft: "2px"
                  }}>💬</span>
                )}
                <span>{arg.dayNumberText}</span>
              </div>
            );
          }}
          eventDidMount={(info) => {
            if (info.event.extendedProps.tooltip) {
              const tooltipDiv = document.createElement("div");
              tooltipDiv.innerText = info.event.extendedProps.tooltip;
              tooltipDiv.style.position = "absolute";
              tooltipDiv.style.backgroundColor = "#333";
              tooltipDiv.style.color = "#fff";
              tooltipDiv.style.padding = "6px 10px";
              tooltipDiv.style.borderRadius = "6px";
              tooltipDiv.style.fontSize = "12px";
              tooltipDiv.style.whiteSpace = "pre-line";
              tooltipDiv.style.zIndex = "1000";
              tooltipDiv.style.display = "none";

              document.body.appendChild(tooltipDiv);

              info.el.addEventListener("mouseenter", (e) => {
                tooltipDiv.style.left = e.pageX + 10 + "px";
                tooltipDiv.style.top = e.pageY + 10 + "px";
                tooltipDiv.style.display = "block";
              });

              info.el.addEventListener("mouseleave", () => {
                tooltipDiv.style.display = "none";
              });
            }
          }}
          datesSet={(arg) => {
            const viewStart = arg.view.currentStart;
            const newMonth = `${viewStart.getFullYear()}-${String(viewStart.getMonth() + 1).padStart(2, "0")}`;
            setCurrentMonth(newMonth);
          }}
        />
      </div>
    </div>
  );
};

export default CalendarView;
