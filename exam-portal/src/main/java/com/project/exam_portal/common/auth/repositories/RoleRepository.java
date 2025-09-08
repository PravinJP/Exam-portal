package com.project.exam_portal.common.auth.repositories;

import com.project.exam_portal.common.auth.models.AppRole;
import com.project.exam_portal.common.auth.models.Roles;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Roles,Long> {


    Optional<Roles> findByRoleName(AppRole appRole);
    boolean existsByRoleName(AppRole roleName);
}
