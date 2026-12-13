package com.fitlog.model;

public class Workout {
    private Integer id;
    private String title;
    private String date;
    private String userName;

    public Workout() {

    }
    public Workout(Integer id, String title, String date, String userName) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.userName = userName;
    }
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
}