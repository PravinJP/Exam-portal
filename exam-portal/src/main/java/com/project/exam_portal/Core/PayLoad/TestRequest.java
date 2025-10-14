package com.project.exam_portal.Core.PayLoad;


import java.util.List;

public class TestRequest {
    private String title;              // test title
    private String description;        // optional description
//    private int num_mcq_questions;
    private int num_coding_questions;
    private String difficulty;
    private List<String> topics;
    private String language;

    public TestRequest() {}

    public TestRequest(String title, String description, String difficulty, String language, int num_coding_questions,  List<String> topics) {
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.language = language;
        this.num_coding_questions = num_coding_questions;

        this.topics = topics;
    }

    public List<String> getTopics() {
        return topics;
    }

    public void setTopics(List<String> topics) {
        this.topics = topics;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }



    public int getNum_coding_questions() {
        return num_coding_questions;
    }

    public void setNum_coding_questions(int num_coding_questions) {
        this.num_coding_questions = num_coding_questions;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
