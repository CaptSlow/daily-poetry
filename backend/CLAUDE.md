# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
./mvnw spring-boot:run          # start the API (port 8080)
./mvnw test                     # run all tests
./mvnw test -Dtest=ClassName    # run a single test class
./mvnw compile                  # compile only
```

- API: `http://localhost:8080`
- Actuator health: `http://localhost:8090/actuator/health` (separate management port)
- HTTP scratch files live in `http/` — use with the IntelliJ HTTP Client, environment `local`

## Lombok

Lombok 1.18.38 is pinned in `pom.xml` (overrides the Spring Boot BOM version) and wired via `annotationProcessorPaths` in the compiler plugin. Both are required for Java 25 compatibility. Do not remove either.

All injectable classes use `@RequiredArgsConstructor` — no hand-written constructors, no `@Autowired`.

## Poem rotation

`PoemService.loadData()` (`@PostConstruct`) loads all poems from `LocalPoemService`, sorts them by title for stable ordering, and stores them as a `List<Poem>`.

At request time: `today.getDayOfYear() % poems.size()` selects the poem deterministically. `LocalDate.now(clock)` is used so the `Clock` bean can be substituted in tests.

`LocalPoemService` pre-loads all `src/main/resources/data/poems/*.json` into a `Map<title, Poem>` at startup via its own `@PostConstruct`. Because `PoemService` constructor-injects `LocalPoemService`, Spring guarantees this runs first.

## Adding a poem

Create `src/main/resources/data/poems/<slug>.json`:
```json
{
  "title": "Poem Title",
  "author": "Author Name",
  "lines": ["First line,", "Second line.", "", "New stanza."]
}
```
Empty strings in `lines` are stanza breaks. The file is picked up automatically on restart and inserted into the rotation in alphabetical title order.

## API response shape

`GET /api/v1/poem/today`:
```json
{ "title": "...", "author": "...", "lines": ["..."], "lineCount": 14, "date": "2026-05-28" }
```

## Testing

Integration tests (`src/test/`) use `@MockitoBean Clock clock` stubbed in `@BeforeEach` to pin the date and make poem selection deterministic.

Current poems (sorted): Casabianca (0), The Soldier (1), When You Are Old (2).
Fixed date `2026-01-25` → `dayOfYear 25` → `25 % 3 = 1` → "The Soldier" by Rupert Brooke.
