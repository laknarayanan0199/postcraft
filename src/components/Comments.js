'use client';

import { useState } from 'react';

export default function Comments({ comments, total }) {
  const [showAll, setShowAll] = useState(false);
  const displayedComments = showAll ? comments : comments.slice(0, 3);

  if (!comments || comments.length === 0) {
    return (
      <section className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Comments
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          No comments yet. Be the first to comment!
        </p>
      </section>
    );
  }

  return (
    <section className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white">
        Comments ({total})
      </h2>

      <div className="space-y-4 sm:space-y-6">
        {displayedComments.map((comment) => (
          <article
            key={comment.id}
            className="p-4 sm:p-5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
          >
            {/* Comment header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                  {comment.user.fullName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                    {comment.user.fullName}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    @{comment.user.username}
                  </p>
                </div>
              </div>
              
              {/* Likes */}
              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm">
                <span>👍</span>
                <span>{comment.likes}</span>
              </div>
            </div>

            {/* Comment body */}
            <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              {comment.body}
            </p>
          </article>
        ))}
      </div>

      {/* Show more/less button */}
      {comments.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 sm:mt-6 w-full py-2.5 text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors text-sm sm:text-base"
        >
          {showAll ? 'Show less comments' : `Show all ${comments.length} comments`}
        </button>
      )}
    </section>
  );
}
