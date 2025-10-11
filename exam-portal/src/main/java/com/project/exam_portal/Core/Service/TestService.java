// com.project.exam_portal.Core.Service.TestService.java

package com.project.exam_portal.Core.Service;

import com.project.exam_portal.Core.Model.Test;
import com.project.exam_portal.Core.Repositories.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    // ✅ Safe: get a test by ID (used by both roles, but student version will sanitize)
    public Test findTestById(Long id) {
        return testRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Test not found"));
    }

    // ❌ Remove getAllTest() from Core — it's not role-safe!
    // Instead, let each role define its own filtering.
}