import type { Poem } from '../services/api';
import './PoemCard.css';

// Props are how a parent component passes data down to a child.
// Here, App.tsx fetches the poem and passes it in as `poem`.
interface Props {
  poem: Poem;
}

// A "component" in React is just a function that returns JSX (HTML-like syntax).
// This component is purely presentational — it receives data and renders it.
export default function PoemCard({ poem }: Props) {
  const formattedDate = new Date(poem.date + 'T00:00:00').toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="poem-card">
      <p className="poem-date">{formattedDate}</p>

      <hr className="poem-divider" />

      <h1 className="poem-title">{poem.title}</h1>
      <p className="poem-author">{poem.author}</p>

      {/* poem.lines is an array, so we use .map() to turn each line into a <p>.
          The `key` prop helps React track which items changed in a list. */}
      <div className="poem-body">
        {poem.lines.map((line, index) => (
          <p key={index} className={line === '' ? 'poem-stanza-break' : 'poem-line'}>
            {line === '' ? ' ' : line}
          </p>
        ))}
      </div>

      {/* Conditional rendering: only show the audio player if the poem has audio.
          The && operator renders the right side only when the left side is truthy. */}
      {poem.audioUrl && (
        <div className="poem-audio">
          <p className="audio-label">Listen</p>
          <audio controls src={poem.audioUrl} />
        </div>
      )}
    </article>
  );
}
