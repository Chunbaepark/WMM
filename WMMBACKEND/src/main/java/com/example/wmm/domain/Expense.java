package com.example.wmm.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder(toBuilder = true)
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate date;

    private int amount;

    private String category;

    private String memo;

    @Enumerated(EnumType.STRING) // ENUM을 문자열로 저장
    private ExpenseType type; // ✅ 수입/지출 구분 필드 추가

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // ✅ 수입/지출 타입 정의
    public enum ExpenseType {
        INCOME, EXPENSE
    }
}
