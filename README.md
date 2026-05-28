# Daily Poetry

A daily poem app with a Spring Boot API, a React web front-end, and a React Native mobile app.

## Project structure

```
daily-poetry/
  backend/   Java 25 + Spring Boot 3.5 API
  web/       React (Vite) web app
  mobile/    Expo (React Native) app
```

---

## Prerequisites

- [Java 25](https://openjdk.org/projects/jdk/25/)
- [Node.js](https://nodejs.org) (for `web/` and `mobile/`)
- [Expo CLI](https://docs.expo.dev/get-started/installation/): `npm install -g expo-cli`
- [Android Studio](https://developer.android.com/studio) (for emulator) **or** Expo Go on a physical device

> Maven is not required globally — the project includes an `mvnw` wrapper.

---

## Backend

```bash
cd backend
./mvnw spring-boot:run
```

API runs at `http://localhost:8080`. Health check runs on a separate port at `http://localhost:8090/actuator/health`.

| Endpoint | Description |
|---|---|
| `GET /api/v1/poem/today` | Today's poem |

### Configuration

Settings are in `backend/src/main/resources/application.yml`:

| Property | Default | Description |
|---|---|---|
| `server.port` | `8080` | Port the API listens on |
| `management.server.port` | `8090` | Port for the actuator health endpoint |

---

## Web

A basic React app for displaying the daily poem — intended as a learning project alongside the mobile app.

```bash
cd web
npm install
npm run dev
```

Opens at `http://localhost:5173`. Requires the backend to be running.

### Structure

```
web/src/
  services/api.ts          API fetch logic
  components/PoemCard.tsx  Poem display component
  App.tsx                  Root component (state, data fetching)
```

---

## Mobile

### Android emulator (recommended for local dev)

The config uses `10.0.2.2:8080`, which the Android emulator maps to your host machine automatically — no changes needed.

```bash
cd mobile
npm install
npm run android
```

### Physical device

Find your machine's local IP:
```bash
ipconfig getifaddr en0  # Mac
```

Update `mobile/constants/config.ts`:
```ts
const DEV_API_HOST = 'http://YOUR_IP:8080';
```

Then:
```bash
npm start
# scan the QR code with Expo Go
```

---

## How the daily poem works

`backend/src/main/resources/data/poems.json` contains a curated list of 30 classic poems. The backend picks one deterministically by day-of-year and looks up the full text in this order:

1. **Local JSON** — `backend/src/main/resources/data/poems/` (takes priority)
2. **PoetryDB** — falls back to the [PoetryDB](https://poetrydb.org) public API if no local file exists

### Adding a local poem

Create a JSON file in `backend/src/main/resources/data/poems/`:

```json
{
  "title": "Poem Title",
  "author": "Author Name",
  "lines": [
    "First line of the poem,",
    "Second line of the poem.",
    "",
    "New stanza starts here."
  ]
}
```

Blank strings in `lines` represent stanza breaks. The file is picked up automatically on next restart — no code changes needed.

### Extending the poem rotation

Add entries to `backend/src/main/resources/data/poems.json`:
```json
{ "author": "Author Name", "title": "Poem Title" }
```
