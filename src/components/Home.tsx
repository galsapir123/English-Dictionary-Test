import { useState, type KeyboardEvent } from 'react';
import type { WordEntry, HistoryItem } from '../types';

// Props: we need to be able to add items to the history list
interface HomeProps {
  addToHistory: (item: HistoryItem) => void;
}

export default function Home({ addToHistory }: HomeProps) {
  // The word the user typed
  const [inputWord, setInputWord] = useState<string>('');

  // Results from the API
  const [results, setResults] = useState<WordEntry[] | null>(null);

  // Whether we are currently loading
  const [loading, setLoading] = useState<boolean>(false);

  // Error message to show if something goes wrong
  const [error, setError] = useState<string>('');

  // Called when the user clicks the Search button
  const handleSearch = async () => {
    const word = inputWord.trim();

    // Don't search if the input is empty
    if (!word) {
      setError('Please enter a word to search.');
      return;
    }


    
    // Reset state before the new search
    setLoading(true);
    setError('');
    setResults(null);

    try {
      // Call the dictionary API
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );

      // If the word is not found, the API returns 404
      if (!response.ok) {
        setError(`The word "${word}" was not found. Please check the spelling and try again.`);
        setLoading(false);
        return;
      }

      const data: WordEntry[] = await response.json();
      setResults(data);

      // Save this search to history
      addToHistory({
        word: word,
        timestamp: new Date(),
      });

    } catch (err) {
      // Network error or other problem
      setError('Something went wrong. Please check your internet connection and try again.');
    }

    setLoading(false);
  };

  // Allow pressing Enter to search
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="page-container home-page">
      <h1 className="page-title">English Dictionary</h1>

      {/* Search Box */}
      <div className="search-section">
        <label className="search-label" htmlFor="word-input">
          Enter a word
        </label>
        <div className="search-row">
          <input
            id="word-input"
            className="search-input"
            type="text"
            placeholder="e.g. amazing, curious, light..."
            value={inputWord}
            onChange={(e) => setInputWord(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="search-button"
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* Error message */}
        {error && <div className="error-message">{error}</div>}
      </div>

      {/* Loading indicator */}
      {loading && <p className="loading-text">Looking up the word...</p>}

      {/* Results */}
      {results && results.length > 0 && (
        <div className="results-section">
          {/* Show the searched word as a title */}
          <h2 className="word-title">{results[0].word}</h2>

          {/* Loop through all meanings */}
          {results[0].meanings.map((meaning, meaningIndex) => (
            <div key={meaningIndex} className="meaning-block">

              {/* Show part of speech badge (e.g. "noun", "verb") */}
              <span className="part-of-speech">{meaning.partOfSpeech}</span>

              {/* Show all definitions for this meaning */}
              <ol className="definitions-list">
                {meaning.definitions.map((def, defIndex) => (
                  <li key={defIndex}>{def.definition}</li>
                ))}
              </ol>

              {/* Divider between meanings, except after the last one */}
              {meaningIndex < results[0].meanings.length - 1 && (
                <hr className="meaning-divider" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
