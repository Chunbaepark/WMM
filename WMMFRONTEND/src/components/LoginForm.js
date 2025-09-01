import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../App.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/users/login",
        { email, password },
        { withCredentials: true }
      );
      await login();
      navigate("/calendar");
    } catch (error) {
      setMessage("❌ 로그인 실패: " + (error.response?.data || "서버 오류"));
    }
  };

  const inputStyle = {
    width: "100%",
    marginBottom: "15px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#d63384", // ✅ 동일한 색상
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
    lineHeight: "1.4",
  };

  const formStyle = {
    maxWidth: "400px",
    margin: "0 auto",
    padding: "20px",
    backgroundColor: "#fff0f5",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  };

  return (
    <div style={formStyle}>
      <input
        type="email"
        placeholder="이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="비밀번호"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />
      <button onClick={handleLogin} style={buttonStyle}>
        로그인
      </button>
      {message && (
        <p style={{ marginTop: "10px", fontWeight: "bold", color: "crimson" }}>
          {message}
        </p>
      )}
      <p style={{ marginTop: "12px", fontSize: "14px", textAlign: "center" }}>
        아직 회원이 아니신가요?{" "}
        <Link to="/register" style={{ color: "#d63384", fontWeight: "bold" }}>
          회원가입
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
