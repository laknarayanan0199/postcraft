'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const TagFilter = ({ tags, maxVisible = 12, title = "Filter by Tag:" }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!tags || tags.length === 0) return null;

  const visibleTags = isExpanded ? tags : tags.slice(0, maxVisible);
  const hiddenCount = tags.length - maxVisible;

  return (
    <div className="mb-8">
      <h2 className="text-sm font-semibold text-gray-500 mb-3">{title}</h2>
      <div className="flex flex-wrap items-center gap-2">
        {visibleTags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 rounded-full transition-colors"
          >
            {tag}
          </Link>
        ))}
        {tags.length > maxVisible && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors cursor-pointer"
          >
            {isExpanded ? 'Show less' : `+${hiddenCount} more`}
          </button>
        )}
      </div>
    </div>
  );
};

export default TagFilter;
