package com.example.wmm.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class ExpenseResponse {
    private Long id;
    private LocalDate date;
    private int amount;
    private String category;
    private String memo;
    private String type; // ✅ "INCOME" 또는 "EXPENSE"
}
