// com.project.exam_portal.Core.Repositories.CodingQuestionRepository.java

package com.project.exam_portal.Core.Repositories;


import com.project.exam_portal.Core.Model.CodingQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CodingQuestionRepository extends JpaRepository<CodingQuestion, Long> {
    List<CodingQuestion> findByTest_TestId(Long testId);
}
