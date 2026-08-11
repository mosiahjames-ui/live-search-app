export interface SearchResult {
  id: number;
  title: string;
  description: string;
}

export const fetchSearchResults = async (
  query: string,
  signal: AbortSignal
): Promise<SearchResult[]> => {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 600));

  // If the signal was aborted during the timeout, throw an error
  if (signal.aborted) {
    throw new Error('Aborted');
  }

  // Simulate a network error for specific query to test error handling
  if (query.toLowerCase() === 'error') {
    throw new Error('Network error');
  }

  const allResults: SearchResult[] = [
    { id: 1, title: 'React Documentation', description: 'Learn how to build dynamic interfaces with React.' },
    { id: 2, title: 'TypeScript Guide', description: 'Master types and interfaces for robust code.' },
    { id: 3, title: 'Vite Quick Start', description: 'Build lightning-fast frontend apps with Vite.' },
    { id: 4, title: 'Next.js Tutorial', description: 'Full-stack React framework for the web.' },
    { id: 5, title: 'Tailwind CSS', description: 'Rapidly build modern websites without leaving your HTML.' },
    { id: 6, title: 'Redux Toolkit', description: 'The official, opinionated, efficient toolset for Redux.' },
  ];

  const filteredResults = allResults.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase())
  );

  return filteredResults;
};