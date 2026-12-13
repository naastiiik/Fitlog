package com.fitlog.service;

import com.fitlog.dao.WorkoutDao;
import com.fitlog.model.Workout;
import java.util.List;

public class WorkoutService {
    private final WorkoutDao workoutDao;
    public WorkoutService(WorkoutDao workoutDao) { this.workoutDao = workoutDao; }

    public List<Workout> getWorkoutsByUser(String userName) {
        if (userName == null || userName.trim().isEmpty()) return List.of();
        return workoutDao.findByUserName(userName);
    }

    public Workout createWorkout(String title, String date, String userName) {
        validateWorkout(title, date);
        return workoutDao.save(title, date, userName);
    }

    public boolean deleteWorkout(int id) { return workoutDao.deleteById(id); }

    private void validateWorkout(String title, String date) {
        if (title == null || title.trim().isEmpty()) throw new IllegalArgumentException("Название не может быть пустым");
        if (title.length() > 255) throw new IllegalArgumentException("Название слишком длинное");
        if (date == null || date.trim().isEmpty()) throw new IllegalArgumentException("Дата не может быть пустой");
    }
}