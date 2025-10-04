import { useState } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export const ErrorTest = () => {
  const [shouldError, setShouldError] = useState(false);
  const [reloaded, setReloaded] = useState(false);

  if (shouldError && !reloaded) {
    // Instead of actually throwing the error, we show a simulated error screen
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center border border-gray-200">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong!</h1>
          <p className="text-gray-600 mb-6">Don’t worry — you can reload and try again.</p>
          
         <div className="flex justify-center">
            <button
              onClick={() => setReloaded(true)}
              className="flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold"
            >
              <RefreshCw className="w-5 h-5" />
              Reload Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (reloaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Reloaded!</h1>
          <p className="text-gray-600 mb-4">You can test another error below</p>
          <button
            onClick={() => { setShouldError(false); setReloaded(false); }}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center border border-gray-200">
        <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Error Boundary Test
        </h1>
        <p className="text-gray-600 mb-6">
          Click the button below to trigger a simulated error screen.
        </p>
        
        <button
          onClick={() => setShouldError(true)}
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold"
        >
          Trigger Error
        </button>
      </div>
    </div>
  );
};