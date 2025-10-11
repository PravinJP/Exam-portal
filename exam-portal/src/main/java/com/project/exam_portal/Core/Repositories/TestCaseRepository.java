    // com.project.exam_portal.Core.Repositories.TestCaseRepository.java

    package com.project.exam_portal.Core.Repositories;


    import com.project.exam_portal.Core.Model.TestCase;
    import org.springframework.data.jpa.repository.JpaRepository;
    import org.springframework.stereotype.Repository;
    import java.util.List;

    @Repository
    public interface TestCaseRepository extends JpaRepository<TestCase, Long> {

        // For students: get only visible/sample test cases
        List<TestCase> findByQuestion_QuestionIdAndIsHiddenFalse(Long questionId);

        // For teachers/evaluation: get all test cases including hidden
        List<TestCase> findByQuestion_QuestionId(Long questionId);

        // Optional: get all test cases by test ID
        List<TestCase> findByQuestion_Test_TestId(Long testId);
    }