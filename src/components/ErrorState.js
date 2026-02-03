'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorState({ 
  error, 
  reset, 
  title = "Something went wrong",
  message = "We couldn't load this content. This might be a temporary issue.",
  icon = "😕",
  backLink = "/blog",
  backText = "Back to Blog"
}) {
  useEffect(() => {
    if (error) {
      console.error('Error:', error);
    }
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl text-center">
      <div className="mb-8">
        <span className="text-6xl">{icon}</span>
      </div>
      
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        {title}
      </h1>
      
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        {message}
      </p>

      <div className="flex items-center justify-center gap-4">
        {reset && (
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try again
          </button>
        )}
        
        <Link
          href={backLink}
          className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
        >
          {backText}
        </Link>
      </div>
    </div>
  );
}
