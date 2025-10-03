import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

/**
 * Error Test Page - Triggers error boundary for testing
 * Requirements: Route to test error boundary (5 marks)
 */
export const ErrorTest = () => {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    // This will trigger the error boundary
    throw new Error('Test error triggered! Error boundary should catch this.');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Error Boundary Test
        </h1>
        <p className="text-gray-600 mb-6">
          Click the button below to trigger an error and test the error boundary component.
        </p>
        
        <button
          onClick={() => setShouldError(true)}
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
        >
          Trigger Error
        </button>
      </div>
    </div>
  );
};