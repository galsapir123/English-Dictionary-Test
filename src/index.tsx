import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// This is the entry point of the React app.
// It finds the <div id="root"> in public/index.html and renders our App inside it.

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
