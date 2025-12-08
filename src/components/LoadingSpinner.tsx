import { cn } from "../utils/cn";

export const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div 
      className={cn("flex items-center justify-center", className)}
      role="status"
      aria-live="polite"
    >
      <div 
        className={cn(
          "animate-spin rounded-full border-b-2 border-blue-600",
          sizes[size]
        )}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
};