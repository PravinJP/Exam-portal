package com.project.exam_portal.common.auth.repositories;

import com.project.exam_portal.common.auth.models.AppRole;
import com.project.exam_portal.common.auth.models.Roles;
import com.project.exam_portal.common.auth.models.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import javax.management.relation.Role;
import java.util.Optional;

public interface UserRepository extends JpaRepository<Users,Long> {

    boolean existsByRole(AppRole role);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    Optional<Users> findByUsername(String username);
}
