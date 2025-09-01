import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const PrivateRoute = ({ children }) => {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return <div>로딩 중...</div>; // 또는 스피너
  }

  return isLoggedIn ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
