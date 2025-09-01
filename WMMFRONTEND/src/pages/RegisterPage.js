import React from "react";
import RegisterForm from "../components/RegisterForm";
import "../App.css";

const RegisterPage = () => {
  return (
    <div className="page-container">
      <h2 className="page-title">회원가입</h2>
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;
