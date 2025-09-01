import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div style={styles.wrapper}> {/* 🔥 흰색 배경 */}
      <div style={styles.container}> {/* 🔥 분홍 카드 */}
        <h1 style={styles.title}>💸 Where is My Money? (WMM)</h1>
        <p style={styles.description}>
          <strong>WMM</strong>은 당신의 일상 속 지출을 정리하고 분석하여, 더 나은 소비 습관을 만드는 데 도움을 주는
          <strong> 개인 가계부 웹앱</strong>입니다.
        </p>
        <p style={styles.description}>
          수입과 지출을 날짜별로 기록하고, <strong>카테고리별 분석</strong>, <strong>월별 추이 비교</strong>,
          <strong> 지출 목표 설정</strong>까지! 시각화된 차트를 통해 나의 소비 패턴을 한눈에 파악할 수 있어요.
        </p>

        <p style={styles.description}>주요 기능</p>
        <ul style={styles.list}>
          <li>📅 <strong>날짜별 지출 등록</strong> 및 달력 기반 확인</li>
          <li>📊 <strong>월별/카테고리별 지출 요약</strong> 차트 시각화</li>
          <li>📈 <strong>주간 요약</strong> 및 지출 비교 분석</li>
          <li>🎯 <strong>월별 목표 지출 설정</strong> 및 초과 여부 표시</li>
        </ul>

        <p style={styles.description}>
          로그인 후, 나만의 지출 히스토리를 정리해보세요.
        </p>

        <Link to="/calendar" style={styles.button}>지금 시작하기 →</Link>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#ffffff", // ✅ 배경은 흰색
    padding: "60px 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "start",
  },
  container: {
    width: "100%",
    maxWidth: "700px",
    backgroundColor: "#fff0f5", // ✅ 카드 배경은 분홍색
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "20px",
    color: "#d63384",
  },
  description: {
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "16px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginBottom: "30px",
    textAlign: "left",
    paddingLeft: "20px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    backgroundColor: "#d63384",
    color: "#fff",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default HomePage;
