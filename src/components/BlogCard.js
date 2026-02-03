import Link from 'next/link';
import TagList from './TagList';

const BlogCard = ({ post }) => {
  const { id, title, excerpt, tags, readingTime, views, reactions } = post;

  return (
    <article className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200 bg-white dark:bg-gray-800">
      <header>
        <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          <Link 
            href={`/blog/${id}`}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {title}
          </Link>
        </h2>
        
        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            👁️ {views}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            👍 {reactions?.likes || 0}
          </span>
          <span>•</span>
          <span>{readingTime} min read</span>
        </div>
      </header>

      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{excerpt}</p>

      {tags && tags.length > 0 && (
        <div className="mb-4">
          <TagList tags={tags} small />
        </div>
      )}

      <Link 
        href={`/blog/${id}`} 
        className="text-blue-500 dark:text-blue-400 hover:underline font-medium inline-flex items-center gap-1"
      >
        Read more
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </article>
  );
};

export default BlogCard;