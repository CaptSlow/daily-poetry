package com.dailypoetry.model;

import java.util.List;

public record PoemOfTheDay(
        String title,
        String author,
        List<String> lines,
        int lineCount,
        String date
) {}
