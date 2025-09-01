import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ExpensePage from "./pages/ExpensePage";
import ChartPage from "./pages/ChartPage";
import CalendarPage from "./pages/CalendarPage";
import ExpenseDetailPage from "./pages/ExpenseDetailPage";
import HomePage from "./pages/HomePage";
import CalendarListPage from "./pages/CalendarListPage";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./contexts/AuthContext";


function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* 🔒 로그인 필요 경로 */}
          <Route
            path="/expenses"
            element={
              <PrivateRoute>
                <ExpensePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/charts"
            element={
              <PrivateRoute>
                <ChartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/calendar"
            element={
              <PrivateRoute>
                <CalendarPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/expense/:date"
            element={
              <PrivateRoute>
                <ExpenseDetailPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/calendar/list"
            element={
              <PrivateRoute>
                <CalendarListPage />
              </PrivateRoute>
            }
          />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
