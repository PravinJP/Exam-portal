package com.project.exam_portal.common.auth.services;

import com.project.exam_portal.common.auth.models.AppRole;
import com.project.exam_portal.common.auth.models.Roles;
import com.project.exam_portal.common.auth.models.Users;
import com.project.exam_portal.common.auth.payload.LoginRequest;
import com.project.exam_portal.common.auth.payload.SignUpRequest;
import com.project.exam_portal.common.auth.payload.UserResponse;
import com.project.exam_portal.common.auth.repositories.RoleRepository;
import com.project.exam_portal.common.auth.repositories.UserRepository;
import com.project.exam_portal.common.auth.payload.ApiResponse;
import com.project.exam_portal.common.auth.security.JwtUtils;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder encoder;
    private final JwtUtils jwtUtil;

    /**
     * 1️⃣ Admin Signup (first time only)
     */
    public ResponseEntity<?> registerAdmin(SignUpRequest signUpRequest) {
        // check if any user with ROLE_ADMIN already exists
        Roles adminRole = roleRepository.findByRoleName(AppRole.ROLE_ADMIN)
                .orElseThrow(() -> new RuntimeException("Error: Admin role not found in DB. Seed roles first!"));

        if (userRepository.existsByRole(adminRole)) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "❌ Admin already exists!"));
        }

        Users admin = new Users(
                null,
                signUpRequest.getUsername(),
                signUpRequest.getEmail(),
                encoder.encode(signUpRequest.getPassword()),
                null,
                true
        );

        admin.setRole(adminRole);

        userRepository.save(admin);

        return ResponseEntity.ok(new ApiResponse(true, "✅ Admin registered successfully!"));
    }

    /**
     * 2️⃣ Register Teacher/Student (by Admin only)
     */
    public ResponseEntity<?> registerUser(SignUpRequest signUpRequest) {
        if (userRepository.existsByUserName(signUpRequest.getUsername())) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "❌ Username already taken!"));
        }

        Users user = new Users(
                null,
                signUpRequest.getUsername(),
                signUpRequest.getEmail(),
                encoder.encode(signUpRequest.getPassword()),
                null,
                true
        );

        AppRole roleEnum;
        if ("TEACHER".equalsIgnoreCase(signUpRequest.getRoles())) {
            roleEnum = AppRole.ROLE_TEACHER;
        } else if ("STUDENT".equalsIgnoreCase(signUpRequest.getRoles())) {
            roleEnum = AppRole.ROLE_STUDENT;
        } else {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "❌ Invalid role. Must be STUDENT or TEACHER"));
        }

        Roles role = roleRepository.findByRoleName(roleEnum)
                .orElseThrow(() -> new RuntimeException("Error: Role not found"));
        user.setRole(role);

        userRepository.save(user);

        return ResponseEntity.ok(new ApiResponse(true, "✅ " + roleEnum.name() + " registered successfully!"));
    }

    /**
     * 3️⃣ Login (Admin/Teacher/Student)
     */
    public ResponseEntity<?> login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUserName(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        ResponseCookie jwtCookie = jwtUtil.generateJwtCookie(userDetails);

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, jwtCookie.toString())
                .body(new UserResponse(
                        userDetails.getId(),
                        userDetails.getUsername(),
                        userDetails.getAuthorities().toString(),
                        jwtCookie.getValue(),   // 🔑 send token in body too
                        "✅ Logged in successfully!"
                ));

    }

    /**
     * 4️⃣ Logout
     */
    public ResponseEntity<?> logout() {
        ResponseCookie cookie = jwtUtil.getCleanJwtCookie();
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new ApiResponse(true, "✅ Logged out successfully!"));
    }
}
