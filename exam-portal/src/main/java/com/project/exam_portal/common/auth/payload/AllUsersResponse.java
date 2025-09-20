package com.project.exam_portal.common.auth.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AllUsersResponse {
    private List<TeacherResponse> teachers;
    private List<StudentResponse> students;
}
