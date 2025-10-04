import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { ErrorTest } from './pages/ErrorTest';
import { NotFound } from './components/NotFound';
import ErrorBoundary from './components/ErrorBoundary';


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