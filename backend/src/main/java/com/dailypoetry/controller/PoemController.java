package com.dailypoetry.controller;

import com.dailypoetry.model.PoemOfTheDay;
import com.dailypoetry.service.PoemService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/poem")
public class PoemController {

    private final PoemService poemService;

    @GetMapping("/today")
    public ResponseEntity<?> getToday() {
        log.info("Get today's poem");
        try {
            PoemOfTheDay poem = poemService.getPoemForToday();
            return ResponseEntity.ok(poem);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", e.getMessage()));
        }
    }

}
