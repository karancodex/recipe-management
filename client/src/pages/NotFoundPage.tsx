import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function NotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-orange-700 mb-2">
        404
      </p>
      <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-900 mb-3">
        Page not found
      </h1>
      <p className="text-stone-600 text-sm sm:text-base mb-8">
        The recipe or page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to home
      </Link>
    </div>
  );
}

export default NotFoundPage;

