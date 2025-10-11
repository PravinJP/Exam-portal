package com.project.exam_portal.Core.PayLoad;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class GenAIResponse {
    private List<CodingQuestionResponse> questions;
}

