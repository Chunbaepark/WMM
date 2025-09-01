package com.example.wmm.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class ExpenseRequest {
    private LocalDate date;
    private int amount;
    private String category;
    private String memo;
    private String type; // ✅ "INCOME" 또는 "EXPENSE"
}
