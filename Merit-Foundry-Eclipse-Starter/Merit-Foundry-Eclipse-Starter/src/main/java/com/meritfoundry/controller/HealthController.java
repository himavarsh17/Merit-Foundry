package com.meritfoundry.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Temporary endpoint to confirm that the Spring Boot backend is running.
 * More controllers will be added after the frontend design is approved.
 */
@RestController
public class HealthController {

    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of(
            "application", "Merit Foundry",
            "status", "running"
        );
    }
}
