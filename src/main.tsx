import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ShowcaseApp from './ShowcaseApp'

const rootElement = document.getElementById('root');

// Check URL to determine which app to load
const useShowcase = window.location.search.includes('showcase') || window.location.pathname.includes('showcase');

console.log('Main.tsx - useShowcase:', useShowcase, 'URL:', window.location.href);

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      {useShowcase ? <ShowcaseApp /> : <App />}
    </React.StrictMode>
  );
} else {
  console.error('Root element not found!');
}