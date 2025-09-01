package com.example.wmm.repository;

import com.example.wmm.domain.Expense;
import com.example.wmm.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    // 전체 조회
    List<Expense> findByUserId(Long userId);

    // 카테고리 기준 필터
    List<Expense> findByUserIdAndCategory(Long userId, String category);

    // 날짜 기준 필터
    List<Expense> findByUserIdAndDate(Long userId, LocalDate date);

    // 카테고리 + 날짜 동시 필터
    List<Expense> findByUserIdAndCategoryAndDate(Long userId, String category, LocalDate date);

    List<Expense> findByUserIdAndCategoryContainingIgnoreCase(Long userId, String category);
    List<Expense> findByUserIdAndCategoryContainingIgnoreCaseAndDate(Long userId, String category, LocalDate date);
    List<Expense> findByUserAndDateBetween(User user, LocalDate start, LocalDate end);

}
