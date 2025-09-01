package com.example.wmm.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "monthly_goal", uniqueConstraints = @UniqueConstraint(columnNames = {"userId", "monthKey"}))
@Getter
@Setter
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private String monthKey; // 예: 2025-07

    private Integer goalAmount;
}
