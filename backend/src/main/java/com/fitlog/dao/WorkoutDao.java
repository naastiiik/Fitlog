package com.fitlog.dao;

import com.fitlog.model.Workout;
import org.springframework.jdbc.core.JdbcTemplate;
import java.util.List;

public class WorkoutDao {
    private final JdbcTemplate jdbcTemplate;
    public WorkoutDao(JdbcTemplate jdbcTemplate) { this.jdbcTemplate = jdbcTemplate; }

    public List<Workout> findByUserName(String userName) {
        String sql = "SELECT id, title, date, user_name FROM workouts WHERE user_name = ? ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, (rs, rowNum) -> new Workout(
                rs.getInt("id"), rs.getString("title"), rs.getString("date"), rs.getString("user_name")
        ), userName);
    }

    public Workout save(String title, String date, String userName) {
        String sql = "INSERT INTO workouts (title, date, user_name) VALUES (?, ?, ?) RETURNING id";
        Integer id = jdbcTemplate.queryForObject(sql, Integer.class, title, date, userName);
        return new Workout(id, title, date, userName);
    }

    public boolean deleteById(int id) {
        return jdbcTemplate.update("DELETE FROM workouts WHERE id = ?", id) > 0;
    }
}