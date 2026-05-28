import { API_BASE_URL } from '@/constants/config';

export interface PoemOfTheDay {
  title: string;
  author: string;
  lines: string[];
  lineCount: number;
  audioUrl: string | null;
  date: string;
}

export async function fetchPoemOfTheDay(): Promise<PoemOfTheDay> {
  const res = await fetch(`${API_BASE_URL}/poem/today`);
  if (!res.ok) {
    throw new Error(`Failed to fetch poem: ${res.status}`);
  }
  return res.json() as Promise<PoemOfTheDay>;
}
