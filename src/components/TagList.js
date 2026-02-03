'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const TagList = ({ tags, small = false, expandable = false, maxVisible = 3 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!tags || tags.length === 0) return null;

  const baseClasses = small
    ? 'px-2 py-0.5 text-xs'
    : 'px-3 py-1 text-sm';

  // For expandable mode (single post page)
  if (expandable) {
    const visibleTags = isExpanded ? tags : tags.slice(0, maxVisible);
    const hiddenCount = tags.length - maxVisible;

    return (
      <div className="flex flex-wrap items-center gap-2">
        {visibleTags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className={`${baseClasses} font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors`}
          >
            #{tag}
          </Link>
        ))}
        {tags.length > maxVisible && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`${baseClasses} font-medium text-gray-500 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors cursor-pointer`}
          >
            {isExpanded ? 'Show less' : `+${hiddenCount} more`}
          </button>
        )}
      </div>
    );
  }

  // For non-expandable mode (blog cards) - show limited tags with "+X more" text
  const visibleTags = tags.slice(0, maxVisible);
  const hiddenCount = tags.length - maxVisible;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {visibleTags.map((tag) => (
        <Link
          key={tag}
          href={`/tags/${tag}`}
          className={`${baseClasses} font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors`}
        >
          #{tag}
        </Link>
      ))}
      {hiddenCount > 0 && (
        <span className={`${baseClasses} font-medium text-gray-400`}>
          +{hiddenCount} more
        </span>
      )}
    </div>
  );
};

export default TagList;