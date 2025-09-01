package com.example.wmm.mapper;

import com.example.wmm.domain.Expense;
import com.example.wmm.domain.Expense.ExpenseType;
import com.example.wmm.dto.ExpenseRequest;
import com.example.wmm.dto.ExpenseResponse;

public class ExpenseMapper {

    public static Expense toEntity(ExpenseRequest request) {
        ExpenseType type;

        try {
            type = ExpenseType.valueOf(request.getType().toUpperCase()); // 🔥 문자열 -> enum 변환
        } catch (Exception e) {
            throw new IllegalArgumentException("유효하지 않은 타입입니다. (INCOME 또는 EXPENSE)");
        }

        // ✅ 부호 보정 로직 추가
        int rawAmount = request.getAmount();
        int signedAmount = (type == ExpenseType.EXPENSE)
                ? -Math.abs(rawAmount)
                : Math.abs(rawAmount);

        return Expense.builder()
                .date(request.getDate())
                .amount(signedAmount) // ✅ 부호 적용된 금액
                .category(request.getCategory())
                .memo(request.getMemo())
                .type(type)
                .build();
    }

    public static ExpenseResponse toResponse(Expense expense) {
        return new ExpenseResponse(
                expense.getId(),
                expense.getDate(),
                expense.getAmount(),
                expense.getCategory(),
                expense.getMemo(),
                expense.getType() != null ? expense.getType().name() : null
        );
    }
}
