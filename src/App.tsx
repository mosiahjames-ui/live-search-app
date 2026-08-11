import { useState, useEffect, useRef } from 'react';

interface SearchResult {
  id: number;
  title: string;
  description: string;
}

// Built-in mock data so no external files are needed
const MOCK_DATA: SearchResult[] = [
  { id: 1, title: 'React Hooks Guide', description: 'Learn useEffect and useState' },
  { id: 2, title: 'Debounce Techniques', description: 'Optimize search input queries' },
  { id: 3, title: 'AbortController API', description: 'Cancel in-flight network requests' },
  { id: 4, title: 'TypeScript Basics', description: 'Type-safe React development' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'empty' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchResults = async (searchQuery: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus('loading');
    setErrorMessage('');

    try {
      // Simulate network delay
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, 500);
        controller.signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });

      if (searchQuery.toLowerCase() === 'error') {
        throw new Error('500 Internal Server Error');
      }

      const filtered = MOCK_DATA.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setResults(filtered);
      setStatus(filtered.length === 0 ? 'empty' : 'idle');
    } catch (err: any) {
      if (err.name === 'AbortError') return;
      setStatus('error');
      setErrorMessage(err.message || 'Network request failed');
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setStatus('idle');
      return;
    }

    const timer = setTimeout(() => {
      fetchResults(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'Arial, sans-serif', color: '#333' }}>
      <h2 style={{ marginBottom: '16px' }}>Live Search</h2>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search (type 'error' to test error state)..."
        style={{
          width: '100%',
          padding: '10px',
          boxSizing: 'border-box',
          fontSize: '14px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />

      <div style={{ marginTop: '20px' }}>
        {status === 'loading' && <p style={{ color: '#0066cc' }}>Searching live results...</p>}

        {status === 'empty' && <p style={{ color: '#777' }}>No results found for "{query}".</p>}

        {status === 'error' && (
          <div style={{ padding: '12px', background: '#fee2e2', border: '1px solid #ef4444', borderRadius: '6px' }}>
            <p style={{ color: '#991b1b', margin: '0 0 8px 0' }}>{errorMessage}</p>
            <button
              onClick={() => fetchResults(query)}
              style={{ padding: '6px 12px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Retry Search
            </button>
          </div>
        )}

        {results.length > 0 && status !== 'loading' && (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {results.map((item) => (
              <li key={item.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                <strong style={{ display: 'block' }}>{item.title}</strong>
                <span style={{ fontSize: '12px', color: '#666' }}>{item.description}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}