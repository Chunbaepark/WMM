package com.example.wmm.service;

import com.example.wmm.domain.Goal;
import com.example.wmm.repository.GoalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GoalService {

    @Autowired
    private GoalRepository goalRepository;

    public void saveGoal(Long userId, String monthKey, Integer goalAmount) {
        Goal goal = goalRepository.findByUserIdAndMonthKey(userId, monthKey)
                .orElseGet(() -> {
                    Goal g = new Goal();
                    g.setUserId(userId);
                    g.setMonthKey(monthKey);
                    return g;
                });

        goal.setGoalAmount(goalAmount);
        goalRepository.save(goal);
    }

    public Integer getGoal(Long userId, String monthKey) {
        return goalRepository.findByUserIdAndMonthKey(userId, monthKey)
                .map(Goal::getGoalAmount)
                .orElse(0); // 목표가 없으면 0
    }
}
