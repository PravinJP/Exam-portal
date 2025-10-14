package com.project.exam_portal.Core.PayLoad;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class GenAIResponse {

    @JsonProperty("coding_questions")
    private List<CodingQuestionResponse> questions;
}

