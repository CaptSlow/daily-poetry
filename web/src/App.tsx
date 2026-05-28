// useState and useEffect are React "hooks" — functions that give components
// built-in features like state and side effects.
import { useState, useEffect } from 'react';
import { fetchPoem, type Poem } from './services/api';
import PoemCard from './components/PoemCard';
import './App.css';

export default function App() {
  // useState declares a piece of state. It returns [currentValue, setterFunction].
  // When you call the setter, React re-renders the component with the new value.
  const [poem, setPoem] = useState<Poem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect runs code after the component renders.
  // The empty array [] means "run once, when the component first appears on screen".
  useEffect(() => {
    fetchPoem()
      .then((data) => {
        setPoem(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Conditional rendering: return different JSX depending on current state.
  if (loading) {
    return <div className="status-message">Loading today's poem...</div>;
  }

  if (error) {
    return (
      <div className="status-message error">
        <p>Could not load poem.</p>
        <p className="error-detail">{error}</p>
        <p className="error-hint">Is the backend running? Try: <code>cd backend && npm run dev</code></p>
      </div>
    );
  }

  // By the time we reach here, poem is guaranteed to be non-null.
  // We pass it down to PoemCard as a prop.
  return (
    <main>
      {poem && <PoemCard poem={poem} />}
    </main>
  );
}
