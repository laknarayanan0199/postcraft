import React from 'react';

const ReadingTime = ({ content }) => {
  const wordsPerMinute = 200; // Average reading speed
  const text = content || '';
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  return (
    <div className="reading-time">
      <p>{readingTime} min read</p>
    </div>
  );
};

export default ReadingTime;