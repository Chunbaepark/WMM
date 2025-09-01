import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const [isLoading, setIsLoading] = useState(true); // 추가

useEffect(() => {
  axios
    .get("http://localhost:8080/api/users/me", { withCredentials: true })
    .then((res) => {
      setIsLoggedIn(true);
      setUserEmail(res.data.email);
    })
    .catch(() => {
      setIsLoggedIn(false);
      setUserEmail("");
    })
    .finally(() => {
      setIsLoading(false); // 🔥 중요!
    });
}, []);


  const login = async () => {
  try {
    const res = await axios.get("http://localhost:8080/api/users/me", { withCredentials: true });
    setIsLoggedIn(true);
    setUserEmail(res.data.email);
  } catch (err) {
    setIsLoggedIn(false);
    setUserEmail("");
  }
};

  const logout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
  };

  return (
  <AuthContext.Provider
    value={{ isLoggedIn, isLoading, login, logout, userEmail }}
  >
    {children}
  </AuthContext.Provider>
);
};

export const useAuth = () => useContext(AuthContext);
