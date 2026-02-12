package com.task.taskmanager.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:3000")  // <-- Allows React frontend
public class TaskController {

    // Example in-memory list of tasks
    private List<String> tasks = new ArrayList<>();

    // Get all tasks
    @GetMapping
    public List<String> getAllTasks() {
        return tasks;
    }

    // Add a new task
    @PostMapping
    public List<String> addTask(@RequestBody String task) {
        tasks.add(task);
        return tasks;
    }

    // Delete a task by index
    @DeleteMapping("/{index}")
    public List<String> deleteTask(@PathVariable int index) {
        if (index >= 0 && index < tasks.size()) {
            tasks.remove(index);
        }
        return tasks;
    }
}
