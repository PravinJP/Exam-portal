package com.project.exam_portal.Core.PayLoad;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class CodingQuestionResponse {
    private String title;
    private String problemStatement;
    private String constraints;
    private String topic;
    private String difficulty;
    private List<TestCaseDTO> sampleTestCases;
    private List<TestCaseDTO> hiddenTestCases;
}