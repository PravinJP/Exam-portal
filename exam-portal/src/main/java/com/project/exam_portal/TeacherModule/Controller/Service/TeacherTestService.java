package com.project.exam_portal.TeacherModule.Controller.Service;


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
import org.springframework.beans.factory.annotation.Autowired;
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
    private RestTemplate restTemplate;

    @Value("${genai.endpoint}")
    private String genAiEndpoint;

    public Test createTest(TestRequest request) {
        Test test = new Test();
        test.setTitle(request.getTitle());
        test.setDescription(request.getDescription());
        test.setDifficulty(request.getDifficulty());
        test.setNumQuestions(request.getNumQuestions());
        test.setTopics(request.getTopics());
        test.setTeacherId(request.getTeacherId());
        test = testRepository.save(test);

        GenAIResponse aiResponse = restTemplate.postForObject(
                genAiEndpoint, request, GenAIResponse.class
        );

        if (aiResponse == null || aiResponse.getQuestions() == null)
            throw new RuntimeException("GenAI returned empty response");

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

    public List<Test> getAllTestsByTeacher(Long teacherId) {
        return testRepository.findByTeacherId(teacherId);
    }
}