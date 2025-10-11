package com.project.exam_portal.StudentModule.Service;

import com.project.exam_portal.Core.Model.CodingQuestion;
import com.project.exam_portal.Core.Model.Test;
import com.project.exam_portal.Core.Repositories.CodingQuestionRepository;
import com.project.exam_portal.Core.Repositories.TestCaseRepository;
import com.project.exam_portal.Core.Repositories.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentTestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private CodingQuestionRepository questionRepository;

    @Autowired
    private TestCaseRepository testCaseRepository;

    // Fetch all active tests for students
    public List<Test> getActiveTests() {
        return testRepository.findByActiveTrue();
    }

    // Fetch coding questions for a test for a student (hide hidden test cases)
    public List<CodingQuestion> getCodingQuestionsForStudent(Long testId) {
        List<CodingQuestion> questions = questionRepository.findByTest_TestId(testId);

        // Replace testCases with only visible/sample test cases
        questions.forEach(q -> q.setTestCases(
                testCaseRepository.findByQuestion_QuestionIdAndIsHiddenFalse(q.getQuestionId())
        ));

        return questions;
    }
}
