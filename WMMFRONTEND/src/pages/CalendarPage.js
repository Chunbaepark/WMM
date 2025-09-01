import React from "react";
import CalendarView from "../components/CalendarView";
import "../App.css";

const CalendarPage = () => {
  return (
    <div className="calendar-page-container">
      <h2 className="calendar-title"></h2>
      <CalendarView />
    </div>
  );
};

export default CalendarPage;
