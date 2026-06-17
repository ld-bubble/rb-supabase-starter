import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';

// A tiny but real starter: a notes board backed by Supabase. Reverse Bubble's
// scaffold agent reshapes this into whatever the user described. It boots clean
// with or without a backend so the preview is always something to look at.

type Note = { id: string; body: string; created_at: string };

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setNotes((data ?? []) as Note[]);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  async function add() {
    if (!supabase || !draft.trim()) return;
    const { error } = await supabase.from('notes').insert({ body: draft.trim() });
    if (error) {
      setError(error.message);
      return;
    }
    setDraft('');
    void load();
  }

  return (
    <main className="wrap">
      <header className="head">
        <span className="logo">◆</span>
        <h1>Your new app</h1>
        <p>Built with Reverse Bubble — describe a change in chat and watch it update.</p>
      </header>

      {!isSupabaseConfigured && (
        <div className="banner">
          Backend not connected yet. Connect a Supabase project (or RB Cloud) to store data.
        </div>
      )}

      <section className="card">
        <div className="row">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="Add a note…"
            disabled={!isSupabaseConfigured}
          />
          <button onClick={add} disabled={!isSupabaseConfigured || !draft.trim()}>
            Add
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        {loading && <div className="muted">Loading…</div>}

        <ul className="list">
          {notes.map((n) => (
            <li key={n.id}>{n.body}</li>
          ))}
          {isSupabaseConfigured && !loading && notes.length === 0 && (
            <li className="muted">No notes yet — add your first above.</li>
          )}
        </ul>
      </section>
    </main>
  );
}
