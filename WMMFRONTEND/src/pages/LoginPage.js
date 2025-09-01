import React from "react";
import LoginForm from "../components/LoginForm";
import "../App.css";

const LoginPage = () => {
  return (
    <div className="page-container">
      <h2 className="page-title">로그인</h2>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
