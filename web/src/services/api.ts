// The shape of a poem returned by our backend API.
// This matches the mobile app's PoemOfTheDay interface exactly.
export interface Poem {
  title: string;
  author: string;
  lines: string[];
  lineCount: number;
  audioUrl: string | null;
  date: string;
}

// The backend runs on port 3000 in development.
// In the browser, `localhost` always refers to your own machine.
const API_BASE = 'http://localhost:8080/api/v1';

// An async function that fetches today's poem and returns it.
// It throws an error if the request fails, so callers can handle it.
export async function fetchPoem(): Promise<Poem> {
  const response = await fetch(`${API_BASE}/poem/today`);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<Poem>;
}
