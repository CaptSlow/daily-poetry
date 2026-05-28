package com.dailypoetry.service;

import com.dailypoetry.model.Poem;
import com.dailypoetry.model.PoemOfTheDay;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@RequiredArgsConstructor
@Service
public class PoemService {

    private final LocalPoemService localPoemService;
    private final Clock clock;

    private List<Poem> poems;

    @PostConstruct
    public void loadData() {
        poems = new ArrayList<>(localPoemService.getAllPoems());
        poems.sort(Comparator.comparing(Poem::title));
    }

    public PoemOfTheDay getPoemForToday() {
        LocalDate today = LocalDate.now(clock);
        int index = today.getDayOfYear() % poems.size();
        Poem poem = poems.get(index);

        return new PoemOfTheDay(
                poem.title(),
                poem.author(),
                poem.lines(),
                poem.lineCount(),
                today.toString()
        );
    }
}
