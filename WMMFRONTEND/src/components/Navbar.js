import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";

const Navbar = () => {
  const { isLoggedIn, logout, userEmail } = useAuth();
  const navigate = useNavigate();
  const [calendarHover, setCalendarHover] = useState(false);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8080/api/users/logout", {}, { withCredentials: true });
      logout();
      navigate("/login");
    } catch (err) {
      console.error("❌ 로그아웃 실패", err);
    }
  };

  return (
    <nav style={navStyle}>
      {/* 왼쪽: 로고 + 메뉴 */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div style={{ fontWeight: "bold", fontSize: "1.5rem" }}>
          <Link to="/" style={logoStyle}>💸 WMM</Link>
        </div>

        {isLoggedIn && (
          <div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
            <Link style={linkStyle} to="/expenses">지출 등록</Link>
            <Link style={linkStyle} to="/charts">지출 요약</Link>

            {/* 달력 보기 + 드롭다운 */}
            <div
              style={{
                position: "relative",
                display: "inline-block",
                verticalAlign: "middle",
              }}
              onMouseEnter={() => setCalendarHover(true)}
              onMouseLeave={() => setCalendarHover(false)}
            >
              <Link style={linkStyle} to="/calendar">달력 보기 ▾</Link>

              <div
                style={{
                  ...dropdownStyle,
                  opacity: calendarHover ? 1 : 0,
                  transform: calendarHover ? "translateY(0)" : "translateY(-8px)",
                  pointerEvents: calendarHover ? "auto" : "none",
                }}
              >
                <Link to="/calendar/list" style={dropdownItemStyle}>
                  📋 리스트 보기
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 오른쪽: 유저 정보 + 로그아웃 */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {isLoggedIn ? (
          <>
            <span>👤 {userEmail}</span>
            <button onClick={handleLogout} style={buttonStyle}>로그아웃</button>
          </>
        ) : (
          <>
            <Link style={linkStyle} to="/login">로그인</Link>
            <Link style={linkStyle} to="/register">회원가입</Link>
          </>
        )}
      </div>
    </nav>
  );
};

// 스타일들

const navStyle = {
  padding: "12px 20px",
  background: "#d63384",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "#fff",
};

const logoStyle = {
  color: "#fff",
  textDecoration: "none",
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "500",
  padding: "6px 8px",
  borderRadius: "4px",
};

const buttonStyle = {
  background: "#fff",
  color: "#d63384",
  border: "none",
  borderRadius: "4px",
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: "500",
};

const dropdownStyle = {
  position: "absolute",
  top: "125%",
  left: 0,
  background: "#e83e8c",
  borderRadius: "6px",
  padding: "6px 0",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  zIndex: 100,
  minWidth: "140px",
  transition: "all 0.2s ease",
};

const dropdownItemStyle = {
  display: "block",
  padding: "8px 16px",
  textDecoration: "none",
  color: "#fff",
  fontWeight: "500",
  transition: "background 0.2s",
};

export default Navbar;
