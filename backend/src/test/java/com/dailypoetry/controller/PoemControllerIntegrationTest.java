package com.dailypoetry.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PoemControllerIntegrationTest {

    // 3 local poems sorted by title: Casabianca (0), The Soldier (1), When You Are Old (2)
    // 2026-01-25 → dayOfYear 25 → 25 % 3 = 1 → "The Soldier" by Rupert Brooke
    private static final LocalDate FIXED_DATE = LocalDate.of(2026, 1, 25);
    private static final Instant FIXED_INSTANT = FIXED_DATE.atStartOfDay(ZoneOffset.UTC).toInstant();

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private Clock clock;

    @BeforeEach
    void setUp() {
        when(clock.instant()).thenReturn(FIXED_INSTANT);
        when(clock.getZone()).thenReturn(ZoneOffset.UTC);
    }

    @Test
    void getToday_returnsOkWithPoem() throws Exception {
        mockMvc.perform(get("/api/v1/poem/today"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("The Soldier"))
                .andExpect(jsonPath("$.author").value("Rupert Brooke"))
                .andExpect(jsonPath("$.lines").isArray())
                .andExpect(jsonPath("$.lines[0]").value("If I should die, think only this of me:"))
                .andExpect(jsonPath("$.date").value("2026-01-25"));
    }

}
