package com.project.exam_portal.Core.PayLoad;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class TestRequest {
    private String title;
    private String description;
    private String difficulty;
    private int numQuestions;
    private List<String> topics;
    private Long teacherId;
    private String language; // optional for coding language
}

