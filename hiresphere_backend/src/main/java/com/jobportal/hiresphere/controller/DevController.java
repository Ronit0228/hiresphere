package com.jobportal.hiresphere.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Set;

@RestController
@RequestMapping("/api/all")
@RequiredArgsConstructor
public class DevController {

    @Qualifier("redisTemplate")
    private final RedisTemplate<String, String> redisTemplate;

    // DELETE AFTER USE - DEVELOPMENT ONLY
    @DeleteMapping("/flush-all-cache")
    public ResponseEntity<String> flushAllCache() {

        redisTemplate
                .getConnectionFactory()
                .getConnection()
                .serverCommands()
                .flushDb();

        return ResponseEntity.ok("Redis database flushed successfully");
    }
}
