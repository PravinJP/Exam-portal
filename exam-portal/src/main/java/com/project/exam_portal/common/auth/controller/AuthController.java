package com.project.exam_portal.common.auth.controller;

import com.project.exam_portal.common.auth.models.Users;
import com.project.exam_portal.common.auth.payload.LoginRequest;
import com.project.exam_portal.common.auth.payload.SignUpRequest;
import com.project.exam_portal.common.auth.payload.UserResponse;
import com.project.exam_portal.common.auth.payload.ApiResponse;
import com.project.exam_portal.common.auth.services.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    // First Admin signup (only once)
    @PostMapping("/admin-signup")
    public ResponseEntity<?> registerAdmin(@RequestBody SignUpRequest signUpRequest) {
        return authService.registerAdmin(signUpRequest);
    }

    // Admin registers Teacher/Student
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody SignUpRequest signUpRequest) {
        if ("TEACHER".equalsIgnoreCase(signUpRequest.getRoles())) {
            return authService.registerUser(signUpRequest);
        } else if ("STUDENT".equalsIgnoreCase(signUpRequest.getRoles())) {
            return authService.registerUser(signUpRequest);
        } else {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Invalid role. Use TEACHER or STUDENT"));
        }
    }

    // ✅ Login (same idea as your ecommerce /signin)
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest) {
        return authService.login(loginRequest); // this already uses authenticationManager + JwtUtils
    }

    // ✅ Logout
    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser() {
        return authService.logout();
    }

    // ✅ Get current user info
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getLoggedInUser(Authentication authentication) {
        return ResponseEntity.ok(new UserResponse(
                authentication.getName(),
                null, // userId (you can fetch from DB if needed)
                authentication.getAuthorities().toString(),
                null,
                authentication.getName()
        ));
    }
}
