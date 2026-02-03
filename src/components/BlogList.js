import React from 'react';
import BlogCard from './BlogCard';

const BlogList = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        No posts available.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
};

export default BlogList;