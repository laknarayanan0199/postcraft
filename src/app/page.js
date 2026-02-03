import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';

export default async function Home() {
  const allPosts = await getAllPosts();
  const posts = allPosts.slice(0, 6); // Get latest 6 posts

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-black dark:to-gray-900">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 text-center max-w-4xl">
        <h1 className="pb-4 text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent leading-tight">
          Welcome to Postcraft
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
          Discover articles on various topics. 
          Built with Next.js and powered by DummyJSON API.
        </p>
        <Link
          href="/blog"
          className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 dark:bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 active:bg-blue-800 transition-colors text-sm sm:text-base"
        >
          Browse All Posts
        </Link>
      </section>

      {/* Latest Posts Section */}
      <section className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between items-center gap-3 sm:gap-0 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Latest Posts</h2>
          <Link
            href="/blog"
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium text-sm sm:text-base"
          >
            View all →
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8 sm:py-12">
            No posts yet. Check back soon!
          </p>
        )}
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16 max-w-5xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-gray-900 dark:text-white">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🌐</div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">API Powered</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Fetches blog posts dynamically from DummyJSON API.</p>
          </div>
          <div className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🏷️</div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">Tag Filtering</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Organize and filter posts by tags for easy navigation.</p>
          </div>
          <div className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 sm:col-span-2 md:col-span-1">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">⚡</div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900 dark:text-white">Static Generation</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">All pages are statically generated for blazing-fast performance.</p>
          </div>
        </div>
      </section>
    </div>
  );
}