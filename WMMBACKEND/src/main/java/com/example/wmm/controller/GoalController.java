package com.example.wmm.controller;

import com.example.wmm.service.GoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.Map;

@RestController
@RequestMapping("/api/goals")
public class GoalController {

    @Autowired
    private GoalService goalService;

    @PostMapping
    public void saveGoal(@RequestBody Map<String, Object> body, HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");
        String monthKey = (String) body.get("monthKey");
        Integer goalAmount = (Integer) body.get("goalAmount");

        goalService.saveGoal(userId, monthKey, goalAmount);
    }

    @GetMapping
    public Integer getGoal(@RequestParam String monthKey, HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");
        return goalService.getGoal(userId, monthKey);
    }
}
