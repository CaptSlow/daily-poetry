# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev      # dev server → http://localhost:5173
npm run build    # type-check + Vite production build
npm run lint     # ESLint
```

Requires the backend running on port 8080. The API base URL is in `src/services/api.ts`.

## Structure

```
src/
  services/api.ts          fetch logic + Poem type
  components/PoemCard.tsx  presentational component (receives poem as prop)
  components/PoemCard.css  styles
  App.tsx                  root — owns useState/useEffect, renders loading/error/poem
```

`App.tsx` fetches once on mount (`useEffect` with `[]`), holds `poem | null`, `loading`, and `error` in state, and passes the resolved poem down to `PoemCard` as a prop. No router — single page.
