package com.dailypoetry.service;

import com.dailypoetry.model.Poem;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class LocalPoemService {

    private final Map<String, Poem> poemsByTitle = new HashMap<>();
    private final ObjectMapper objectMapper;

    @PostConstruct
    public void loadPoems() throws IOException {
        final var resolver = new PathMatchingResourcePatternResolver();
        final Resource[] resources = resolver.getResources("classpath:data/poems/*.json");

        for (Resource resource : resources) {
            JsonNode node = objectMapper.readTree(resource.getInputStream());
            String title = node.get("title").asText();
            String author = node.get("author").asText();
            List<String> lines = new ArrayList<>();
            node.get("lines").forEach(line -> lines.add(line.asText()));
            poemsByTitle.put(title, new Poem(title, author, lines, lines.size()));
        }
    }

    public Collection<Poem> getAllPoems() {
        return poemsByTitle.values();
    }

}
