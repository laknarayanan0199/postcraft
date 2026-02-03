import { notFound } from 'next/navigation';
import { getAllTags, getPostsByTag } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import TagFilter from '@/components/TagFilter';
import Link from 'next/link';

// Generate static params for all tags
export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({ tag }));
}

// Generate SEO metadata dynamically
export async function generateMetadata({ params }) {
  const { tag } = await params;
  
  return {
    title: `Posts tagged "${tag}" | My Blog`,
    description: `Browse all blog posts tagged with "${tag}"`,
    openGraph: {
      title: `Posts tagged "${tag}" | My Blog`,
      description: `Browse all blog posts tagged with "${tag}"`,
      type: 'website',
    },
  };
}

export default async function TagPage({ params }) {
  const { tag } = await params;
  const posts = await getPostsByTag(tag);
  const allTags = await getAllTags();

  // Check if tag exists
  if (!allTags.some((t) => t.toLowerCase() === tag.toLowerCase())) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link href="/blog" className="text-blue-500 dark:text-blue-400 hover:underline">
          ← Back to Blog
        </Link>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
          Posts tagged with{' '}
          <span className="text-blue-600 dark:text-blue-400">"{tag}"</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Found {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </p>
      </header>

      {/* Other tags */}
      <TagFilter 
        tags={allTags.filter((t) => t.toLowerCase() !== tag.toLowerCase())} 
        maxVisible={12} 
        title="Other tags:"
      />

      {/* Posts grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <p className="text-gray-500 dark:text-gray-400 text-center py-12">
          No posts found with this tag.
        </p>
      )}
    </div>
  );
}