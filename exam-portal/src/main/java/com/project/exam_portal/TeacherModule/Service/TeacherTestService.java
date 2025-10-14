package com.project.exam_portal.TeacherModule.Service;

import com.project.exam_portal.Core.Model.CodingQuestion;
import com.project.exam_portal.Core.Model.Test;
import com.project.exam_portal.Core.Model.TestCase;
import com.project.exam_portal.Core.PayLoad.CodingQuestionResponse;
import com.project.exam_portal.Core.PayLoad.GenAIResponse;
import com.project.exam_portal.Core.PayLoad.TestCaseDTO;
import com.project.exam_portal.Core.PayLoad.TestRequest;
import com.project.exam_portal.Core.Repositories.CodingQuestionRepository;
import com.project.exam_portal.Core.Repositories.TestCaseRepository;
import com.project.exam_portal.Core.Repositories.TestRepository;
import com.project.exam_portal.common.auth.models.Teacher;
import com.project.exam_portal.common.auth.repositories.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.beans.factory.annotation.Value;
import java.util.*;

@Service
public class TeacherTestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private CodingQuestionRepository questionRepository;

    @Autowired
    private TestCaseRepository testCaseRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${genai.endpoint}")
    private String genAiEndpoint;


    public Test createTest(TestRequest request) {
        // --- Get logged-in username from JWT ---
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username;
        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }

        // --- Map username to teacherId ---
        Teacher teacher = teacherRepository.findByUser_Username(username)
                .orElseThrow(() -> new RuntimeException("Teacher not found for username: " + username));
        String teacherId = teacher.getTeacherId();

        // --- Save Test in DB ---
        Test test = new Test();
        test.setTitle(request.getTitle());
        test.setDescription(request.getDescription());
        test.setDifficulty(request.getDifficulty());
        test.setNumQuestions(request.getNum_coding_questions());
        test.setTopics(request.getTopics());
        test.setTeacherId(teacherId);
        test = testRepository.save(test);

        // --- Call AI endpoint ---
        GenAIResponse aiResponse = restTemplate.postForObject(genAiEndpoint, request, GenAIResponse.class);

        if (aiResponse == null || aiResponse.getQuestions() == null)
            throw new RuntimeException("GenAI returned empty response");

        // --- Save Coding Questions + TestCases ---
        for (CodingQuestionResponse qRes : aiResponse.getQuestions()) {
            CodingQuestion cq = new CodingQuestion();
            cq.setTest(test);
            cq.setTitle(qRes.getTitle());
            cq.setProblemStatement(qRes.getProblemStatement());
            cq.setConstraints(qRes.getConstraints());
            cq.setTopic(qRes.getTopic());
            cq.setDifficulty(qRes.getDifficulty());
            cq = questionRepository.save(cq);

            List<TestCase> testCases = new ArrayList<>();
            if (qRes.getSampleTestCases() != null) {
                for (TestCaseDTO sample : qRes.getSampleTestCases()) {
                    TestCase tc = new TestCase();
                    tc.setQuestion(cq);
                    tc.setInput(sample.getInput());
                    tc.setExpectedOutput(sample.getExpectedOutput());
                    tc.setIsHidden(false);
                    testCases.add(tc);
                }
            }
            if (qRes.getHiddenTestCases() != null) {
                for (TestCaseDTO hidden : qRes.getHiddenTestCases()) {
                    TestCase tc = new TestCase();
                    tc.setQuestion(cq);
                    tc.setInput(hidden.getInput());
                    tc.setExpectedOutput(hidden.getExpectedOutput());
                    tc.setIsHidden(true);
                    testCases.add(tc);
                }
            }
            testCaseRepository.saveAll(testCases);
        }

        return test;
    }

    public List<Test> getAllTestsByTeacher(String teacherId) {
        return testRepository.findByTeacherId(teacherId);
    }
}