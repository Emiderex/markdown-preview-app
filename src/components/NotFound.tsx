import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export const NotFound = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center 
                 bg-white text-gray-900 px-4 transition-colors duration-300"
    >
      <div className="max-w-md w-full text-center">
        {/* The 404 text */}
        <h1 className="text-9xl font-extrabold text-black mb-4 tracking-tight animate-fade-in">
          404
        </h1>

        {/* Subtitle */}
        <h2 className="text-3xl font-bold mb-4 animate-fade-in">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-8 animate-fade-in">
          The page you’re looking for doesn’t exist or might have been moved.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center animate-fade-in">
          <Link
            to="/"
            className="inline-flex items-center gap-2 
                       bg-black text-white px-6 py-3 rounded-lg 
                       hover:bg-gray-800 transition-colors duration-300"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 
                       border border-gray-400 text-gray-700 
                       px-6 py-3 rounded-lg hover:bg-gray-100 
                       transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};
