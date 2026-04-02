import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SavedDocs from './pages/SavedDocs';
import ErrorTest from './pages/ErrorTest';
import {NotFound} from './components/NotFound';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/saved" element={<SavedDocs />} />
          <Route path="/error-test" element={<ErrorTest />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;