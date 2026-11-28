import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  label?: string;
}

function LoadingSpinner({ label = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-stone-500">
      <Loader2 className="w-7 h-7 animate-spin text-orange-700" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

export default LoadingSpinner;

