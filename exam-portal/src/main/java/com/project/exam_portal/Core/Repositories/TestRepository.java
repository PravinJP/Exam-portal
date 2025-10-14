// com.project.exam_portal.Core.Repositories.TestRepository.java

package com.project.exam_portal.Core.Repositories;


import com.project.exam_portal.Core.Model.Test;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TestRepository extends JpaRepository<Test, Long> {
    List<Test> findByTeacherId(String teacherId);
    List<Test> findByActiveTrue();
    Optional<Test> findByTestIdAndActiveTrue(Long testId);
}