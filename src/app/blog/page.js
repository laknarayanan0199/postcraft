import { getPaginatedPosts, getAllTags, searchPosts } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import Pagination from '@/components/Pagination';
import TagFilter from '@/components/TagFilter';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';

// SEO metadata for blog listing page
export const metadata = {
  title: 'Blog | My Blog Platform',
  description: 'Read the latest blog posts on web development, programming, and technology.',
  openGraph: {
    title: 'Blog | My Blog Platform',
    description: 'Read the latest blog posts on web development, programming, and technology.',
    type: 'website',
  },
};

export default async function BlogPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page) || 1;
  const searchQuery = params?.q || '';

  // If there's a search query, search posts; otherwise, get paginated posts
  let posts = [];
  let totalPages = 0;
  let currentPage = 1;
  let total = 0;
  let isSearching = false;

  if (searchQuery) {
    isSearching = true;
    posts = await searchPosts(searchQuery);
    total = posts.length;
  } else {
    const result = await getPaginatedPosts(page);
    posts = result.posts;
    totalPages = result.totalPages;
    currentPage = result.currentPage;
    total = result.total;
  }

  const tags = await getAllTags();

  return (
    <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-7xl">
      <header className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">Blog</h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
          {isSearching 
            ? `Found ${total} result${total !== 1 ? 's' : ''} for "${searchQuery}"`
            : `Explore our latest articles. Showing page ${currentPage} of ${totalPages} (${total} total posts)`
          }
        </p>
        
        {/* Search bar */}
        <SearchBar placeholder="Search posts..." />
      </header>

      {/* Show clear search link when searching */}
      {isSearching && (
        <div className="mb-4 sm:mb-6">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors text-sm sm:text-base"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Clear search & show all posts
          </Link>
        </div>
      )}

      {/* Tags filter - hide when searching */}
      {!isSearching && <TagFilter tags={tags} maxVisible={12} />}

      {/* Blog posts grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <span className="text-4xl sm:text-5xl mb-3 sm:mb-4 block">🔍</span>
          <p className="text-gray-500 text-base sm:text-lg mb-3 sm:mb-4">
            {isSearching 
              ? `No posts found for "${searchQuery}"`
              : 'No blog posts yet. Check back soon!'
            }
          </p>
          {isSearching && (
            <Link 
              href="/blog" 
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
            >
              Browse all posts
            </Link>
          )}
        </div>
      )}

      {/* Pagination - only show when not searching */}
      {!isSearching && totalPages > 1 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          basePath="/blog" 
        />
      )}
    </div>
  );
}