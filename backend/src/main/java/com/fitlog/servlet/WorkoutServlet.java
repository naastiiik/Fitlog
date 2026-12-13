package com.fitlog.servlet;

import com.fitlog.config.DatabaseConfig;
import com.fitlog.dao.WorkoutDao;
import com.fitlog.model.Workout;
import com.fitlog.service.WorkoutService;
import com.google.gson.Gson;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.jdbc.core.JdbcTemplate;
import java.io.BufferedReader;
import java.io.IOException;
import java.util.List;

@WebServlet("/api/workouts/*")
public class WorkoutServlet extends HttpServlet {
    private WorkoutService workoutService;
    private final Gson gson = new Gson();

    @Override
    public void init() throws ServletException {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(DatabaseConfig.getDataSource());
        this.workoutService = new WorkoutService(new WorkoutDao(jdbcTemplate));
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        String userName = request.getParameter("userName");
        List<Workout> workouts = workoutService.getWorkoutsByUser(userName);
        response.getWriter().write(gson.toJson(workouts));
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        try {
            StringBuilder body = new StringBuilder();
            try (BufferedReader reader = request.getReader()) {
                String line;
                while ((line = reader.readLine()) != null) body.append(line);
            }
            Workout workout = gson.fromJson(body.toString(), Workout.class);
            Workout created = workoutService.createWorkout(
                    workout.getTitle(), workout.getDate(), workout.getUserName()
            );
            response.setStatus(HttpServletResponse.SC_CREATED);
            response.getWriter().write(gson.toJson(created));
        } catch (IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"error\":\"" + e.getMessage() + "\"}");
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\":\"Внутренняя ошибка сервера\"}");
        }
    }

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        try {
            String pathInfo = request.getPathInfo();
            if (pathInfo == null || pathInfo.equals("/")) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"error\":\"ID тренировки не указан\"}");
                return;
            }
            int workoutId = Integer.parseInt(pathInfo.substring(1));
            boolean deleted = workoutService.deleteWorkout(workoutId);
            response.setStatus(deleted ? HttpServletResponse.SC_OK : HttpServletResponse.SC_NOT_FOUND);
            response.getWriter().write(deleted ? "{\"message\":\"Тренировка удалена\"}" : "{\"error\":\"Тренировка не найдена\"}");
        } catch (NumberFormatException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"error\":\"Неверный формат ID\"}");
        }
    }
}