import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/design-system.css';
import './styles/liqui-theme.css';
import './styles/glin-decor.css';

const LiquiFixturesPage = import.meta.env.DEV
  ? lazy(() => import('./platform/ui/LiquiFixturesPage'))
  : null;
const showLiquiFixtures =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('liqui-fixtures') === '1';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root element #root not found in index.html');
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    {showLiquiFixtures && LiquiFixturesPage ? (
      <Suspense fallback={null}>
        <LiquiFixturesPage />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>,
);
