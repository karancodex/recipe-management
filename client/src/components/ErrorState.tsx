import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

function ErrorState({ message = 'Unable to load recipes.', onRetry }: ErrorStateProps) {
  return (
    <div className="bg-white border border-red-200 rounded-2xl p-8 sm:p-12 text-center max-w-xl mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="font-serif-display text-lg font-semibold text-stone-900 mb-2">
        Something went wrong
      </h3>
      <p className="text-sm text-stone-600 mb-6">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorState;

