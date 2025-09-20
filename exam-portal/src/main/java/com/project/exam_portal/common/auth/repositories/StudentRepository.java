package com.project.exam_portal.common.auth.repositories;

import com.project.exam_portal.common.auth.models.Student;
import com.project.exam_portal.common.auth.models.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByRollNumberAndDepartment(String rollNumber, String department);
    boolean existsByRollNumber(String rollNumber);

    Optional<Student> findByUser(Users user);
}
