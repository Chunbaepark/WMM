package com.example.wmm.dto;

import lombok.*;

@Getter
@Setter
public class UserRegisterRequest {
    private String email;
    private String password;
}