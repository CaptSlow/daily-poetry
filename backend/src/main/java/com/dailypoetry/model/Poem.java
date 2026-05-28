package com.dailypoetry.model;

import java.util.List;

public record Poem(String title, String author, List<String> lines, int lineCount) {}
