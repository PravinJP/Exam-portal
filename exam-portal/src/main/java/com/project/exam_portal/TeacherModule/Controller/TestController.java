package com.project.exam_portal.TeacherModule.Controller;

import com.project.exam_portal.Core.Model.Test;
import com.project.exam_portal.Core.PayLoad.TestRequest;
import com.project.exam_portal.TeacherModule.Service.TeacherTestService;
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


    /**
     * Retrieves all tests created by the logged-in teacher.
     */
    @GetMapping
    public ResponseEntity<List<Test>> getAllTests() {
        // teacherId fetched internally via JWT in the service
        Object principal = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username = (principal instanceof org.springframework.security.core.userdetails.UserDetails)
                ? ((org.springframework.security.core.userdetails.UserDetails) principal).getUsername()
                : principal.toString();

        List<Test> tests = testService.getAllTestsByTeacher(username);
        return ResponseEntity.ok(tests);
    }
}
