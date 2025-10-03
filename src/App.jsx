import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { ErrorTest } from './pages/ErrorTest';
import { NotFound } from './components/NotFound';
import ErrorBoundary from './components/ErrorBoundary';

/**
 * Main App Component with Routing
 * Requirements met:
 * - Error boundary wrapping
 * - Route for error testing
 * - 404 page for undefined routes
 */
function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/error-test" element={<ErrorTest />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;