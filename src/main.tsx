import { createRoot } from 'react-dom/client';

import App from './App';
import { redirectToCanonicalHost } from './lib/canonical';

import './index.css';

if (!redirectToCanonicalHost()) {
  createRoot(document.getElementById('root')!).render(<App />);
}
