package com.project.exam_portal.Core.Model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tests")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Test {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long testId;

    private String teacherId;

    @Column(nullable = false)
    private String title;

    private String description;
    private String difficulty;
    private int numQuestions;
    private Boolean active = false; // for student visibility
    private Integer durationMinutes = 60;
    private LocalDateTime createdAt = LocalDateTime.now();

    @ElementCollection
    @CollectionTable(name = "test_topics", joinColumns = @JoinColumn(name = "test_id"))
    @Column(name = "topic")
    private List<String> topics = new ArrayList<>();

    @OneToMany(mappedBy = "test", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<CodingQuestion> codingQuestions = new ArrayList<>();
}
