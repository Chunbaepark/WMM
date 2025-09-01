package com.example.wmm.service;

import com.example.wmm.domain.Expense;
import com.example.wmm.domain.Expense.ExpenseType;
import com.example.wmm.domain.User;
import com.example.wmm.dto.ExpenseRequest;
import com.example.wmm.repository.ExpenseRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    @Transactional
    public Expense save(Expense expense) {
        if (expense.getType() == ExpenseType.EXPENSE) {
            expense = expense.toBuilder()
                    .amount(-Math.abs(expense.getAmount()))
                    .build();
        } else {
            expense = expense.toBuilder()
                    .amount(Math.abs(expense.getAmount()))
                    .build();
        }

        Expense saved = expenseRepository.save(expense);
        expenseRepository.flush(); // ✅ flush를 통해 즉시 반영되도록
        return saved;
    }

    public List<Expense> getFilteredExpenses(User user, String category, LocalDate date, ExpenseType type) {
        List<Expense> all = expenseRepository.findByUserId(user.getId());

        return all.stream()
                .filter(exp ->
                        (category == null || exp.getCategory().equalsIgnoreCase(category)) &&
                                (date == null || exp.getDate().equals(date)) &&
                                (type == null || exp.getType() == type)
                )
                .collect(Collectors.toList());
    }

    public void deleteExpense(Long id, User user) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("해당 내역이 존재하지 않습니다."));

        if (!expense.getUser().getId().equals(user.getId())) {
            throw new SecurityException("본인의 내역만 삭제할 수 있습니다.");
        }

        expenseRepository.delete(expense);
    }

    public Expense updateExpense(Long id, ExpenseRequest request, User user) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("내역이 존재하지 않습니다."));

        if (!expense.getUser().getId().equals(user.getId())) {
            throw new SecurityException("본인의 내역만 수정할 수 있습니다.");
        }

        ExpenseType type = ExpenseType.valueOf(request.getType());
        int rawAmount = request.getAmount();

        int signedAmount = (type == ExpenseType.EXPENSE)
                ? -Math.abs(rawAmount)
                : Math.abs(rawAmount);

        Expense updated = expense.toBuilder()
                .date(request.getDate())
                .amount(signedAmount)
                .category(request.getCategory())
                .memo(request.getMemo())
                .type(type)
                .build();

        return expenseRepository.save(updated);
    }

    public List<Expense> getExpensesByMonth(User user, String month) {
        LocalDate start = LocalDate.parse(month + "-01");
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());
        return expenseRepository.findByUserAndDateBetween(user, start, end);
    }

    public List<Expense> getExpensesByPeriod(User user, String category, LocalDate startDate, LocalDate endDate, ExpenseType type) {
        LocalDate adjustedEndDate = endDate != null ? endDate.plusDays(1) : null; // ✅ 하루 더함

        List<Expense> all = expenseRepository.findByUserAndDateBetween(user, startDate, adjustedEndDate);

        return all.stream()
                .filter(exp ->
                        (category == null || exp.getCategory().equalsIgnoreCase(category)) &&
                                (type == null || exp.getType() == type)
                )
                .collect(Collectors.toList());
    }

}
