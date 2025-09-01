import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const RegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPhone = (phone) =>
    /^[0-9]{10,11}$/.test(phone); // 10~11자리 숫자만 허용

  const handleRegister = async () => {
    if (!name.trim()) {
      setMessage("❌ 이름을 입력해주세요.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("❌ 올바른 이메일 형식을 입력해주세요.");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ 비밀번호는 최소 6자 이상이어야 합니다.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("❌ 비밀번호가 일치하지 않습니다.");
      return;
    }

    if (!isValidPhone(phone)) {
      setMessage("❌ 전화번호는 숫자만 10~11자 입력해주세요.");
      return;
    }

    if (!agree) {
      setMessage("❌ 약관에 동의하셔야 회원가입이 가능합니다.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/api/users/register",
        { name, email, password, phone },
        { withCredentials: true }
      );
      await axios.post(
        "http://localhost:8080/api/users/login",
        { email, password },
        { withCredentials: true }
      );
      login(email);
      navigate("/expenses");
    } catch (error) {
      const msg =
        error.response?.data?.message || error.response?.data || "서버 오류";
      setMessage("❌ 회원가입 실패: " + msg);
    }
  };

  const formStyle = {
    maxWidth: "450px",
    margin: "40px auto",
    padding: "30px",
    backgroundColor: "#fff0f5",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#d63384",
  };

  const inputStyle = {
    width: "100%",
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#d63384",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  };

  const checkboxContainer = {
    display: "flex",
    alignItems: "center",
    marginBottom: "15px",
    fontSize: "14px",
  };

  return (
    <div style={formStyle}>
      <div style={titleStyle}>회원가입</div>
      <input
        type="text"
        placeholder="이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />
      <input
        type="email"
        placeholder="이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="비밀번호 (6자 이상)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="비밀번호 확인"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        style={inputStyle}
      />
      <input
        type="text"
        placeholder="전화번호 (숫자만)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={inputStyle}
      />
      <div style={checkboxContainer}>
        <input
          type="checkbox"
          id="agree"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          style={{ marginRight: "8px" }}
        />
        <label htmlFor="agree">[필수] 약관에 동의합니다.</label>
      </div>
      <button onClick={handleRegister} style={buttonStyle}>
        회원가입
      </button>
      {message && (
        <p style={{ marginTop: "15px", fontWeight: "bold", color: "crimson", textAlign: "center" }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default RegisterForm;
