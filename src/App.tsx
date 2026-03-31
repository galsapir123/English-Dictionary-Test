import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import History from './components/HistoryPage';
import About from './components/AboutPage';
import type { HistoryItem } from './types';
import './index.css';


export default function App() {
  // This list stores every word the user has searched for
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // This function is passed to the Home page so it can add a new search
  const addToHistory = (item: HistoryItem) => {
    setHistory((prev) => [...prev, item]);
  };

  return (
    <BrowserRouter>
      {/* Navbar is always visible at the top */}
      <Navbar />

      {/* Routes decide which page to show based on the URL */}
      <Routes>
        {/* Home page — pass addToHistory so it can save searches */}
        <Route path="/" element={<Home addToHistory={addToHistory} />} />

        {/* History page — pass history so it can display searches */}
        <Route path="/history" element={<History history={history} />} />

        {/* About page — no props needed */}
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
