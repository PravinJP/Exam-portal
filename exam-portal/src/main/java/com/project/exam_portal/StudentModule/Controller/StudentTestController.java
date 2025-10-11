package com.project.exam_portal.StudentModule.Controller;


import com.project.exam_portal.Core.Model.CodingQuestion;
import com.project.exam_portal.Core.Model.Test;
import com.project.exam_portal.StudentModule.Service.StudentTestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/student/tests")
public class StudentTestController {

    @Autowired
    private StudentTestService testService;

    @GetMapping
    public ResponseEntity<List<Test>> getActiveTests() {
        return ResponseEntity.ok(testService.getActiveTests());
    }

    @GetMapping("/{testId}/questions")
    public ResponseEntity<List<CodingQuestion>> getQuestions(@PathVariable Long testId) {
        return ResponseEntity.ok(testService.getCodingQuestionsForStudent(testId));
    }
}
