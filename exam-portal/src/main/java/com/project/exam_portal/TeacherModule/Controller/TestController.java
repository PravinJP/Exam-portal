package com.project.exam_portal.TeacherModule.Controller;


import com.project.exam_portal.Core.Model.Test;
import com.project.exam_portal.Core.PayLoad.TestRequest;
import com.project.exam_portal.TeacherModule.Controller.Service.TeacherTestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/teacher/tests")
public class TestController {

    @Autowired
    private TeacherTestService testService;

    @PostMapping
    public ResponseEntity<Test> createTest(@RequestBody TestRequest request) {
        Test test = testService.createTest(request);
        return new ResponseEntity<>(test, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Test>> getAllTests(@RequestParam Long teacherId) {
        List<Test> tests = testService.getAllTestsByTeacher(teacherId);
        return ResponseEntity.ok(tests);
    }
}