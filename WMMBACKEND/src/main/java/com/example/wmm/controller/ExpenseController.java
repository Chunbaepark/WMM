package com.example.wmm.controller;

import com.example.wmm.domain.Expense;
import com.example.wmm.domain.Expense.ExpenseType;
import com.example.wmm.domain.User;
import com.example.wmm.dto.ExpenseRequest;
import com.example.wmm.dto.ExpenseResponse;
import com.example.wmm.mapper.ExpenseMapper;
import com.example.wmm.service.ExpenseService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class ExpenseController {

    private final ExpenseService expenseService;

    @PostMapping
    public ResponseEntity<?> addExpense(@RequestBody ExpenseRequest request, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null)
            return ResponseEntity.status(401).body("로그인이 필요합니다.");

        Expense expense = ExpenseMapper.toEntity(request).toBuilder().user(user).build();
        Expense saved = expenseService.save(expense);
        return ResponseEntity.ok(ExpenseMapper.toResponse(saved));
    }

    @GetMapping
    public ResponseEntity<?> getExpenses(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(required = false) String month, // 🔧
            @RequestParam(required = false) String type,
            HttpSession session
    ) {
        User user = (User) session.getAttribute("user");
        if (user == null)
            return ResponseEntity.status(401).body("로그인이 필요합니다.");

        List<Expense> expenses;
        ExpenseType expenseType = null;

        if (type != null) {
            try {
                expenseType = ExpenseType.valueOf(type.toUpperCase());
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body("잘못된 type 값입니다. (INCOME 또는 EXPENSE)");
            }
        }

        // 🔧 month가 있는 경우 => startDate, endDate로 변환
        if (month != null) {
            try {
                String[] parts = month.split("-");
                int year = Integer.parseInt(parts[0]);
                int monthValue = Integer.parseInt(parts[1]);

                LocalDate firstDay = LocalDate.of(year, monthValue, 1);
                LocalDate lastDay = firstDay.withDayOfMonth(firstDay.lengthOfMonth());

                expenses = expenseService.getExpensesByPeriod(user, category, firstDay, lastDay, expenseType);
            } catch (Exception e) {
                return ResponseEntity.badRequest().body("잘못된 month 형식입니다. 예: 2024-07");
            }
        } else if (startDate != null && endDate != null) {
            expenses = expenseService.getExpensesByPeriod(user, category, startDate, endDate, expenseType);
        } else {
            expenses = expenseService.getFilteredExpenses(user, category, date, expenseType);
        }

        List<ExpenseResponse> responseList = expenses.stream()
                .map(ExpenseMapper::toResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(responseList);
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable Long id, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null)
            return ResponseEntity.status(401).body("로그인이 필요합니다.");

        expenseService.deleteExpense(id, user);
        return ResponseEntity.ok("삭제 완료");
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateExpense(@PathVariable Long id,
                                           @RequestBody ExpenseRequest request,
                                           HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null)
            return ResponseEntity.status(401).body("로그인이 필요합니다.");

        Expense updated = expenseService.updateExpense(id, request, user);
        return ResponseEntity.ok(ExpenseMapper.toResponse(updated));
    }
}
