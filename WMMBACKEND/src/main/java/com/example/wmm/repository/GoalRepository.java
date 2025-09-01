package com.example.wmm.repository;

import com.example.wmm.domain.Goal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface GoalRepository extends JpaRepository<Goal, Long> {
    Optional<Goal> findByUserIdAndMonthKey(Long userId, String monthKey);
}
