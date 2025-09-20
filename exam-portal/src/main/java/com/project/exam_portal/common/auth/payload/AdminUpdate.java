package com.project.exam_portal.common.auth.payload;

import lombok.Data;

@Data
public class AdminUpdate {
    private String username;
    private String email;
    private String password;   // optional, only if admin wants to reset
    private String department; // if student/teacher
    private String role;       // optional - ROLE_STUDENT / ROLE_TEACHER / ROLE_ADMIN
}