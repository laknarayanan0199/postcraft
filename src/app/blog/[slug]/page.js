import { notFound } from 'next/navigation';
import { getPostById, getAllPosts, getPostComments } from '@/lib/posts';
import ReadingTime from '@/components/ReadingTime';
import TagList from '@/components/TagList';
import Comments from '@/components/Comments';
import Link from 'next/link';

// Generate static params for SSG
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.id.toString(),
  }));
}

// Generate SEO metadata dynamically
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostById(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | My Blog`,
    description: post.excerpt,
    keywords: post.tags.join(', '),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const [post, commentsData] = await Promise.all([
    getPostById(slug),
    getPostComments(slug),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-3xl">
      {/* Back link */}
      <Link 
        href="/blog" 
        className="text-blue-500 dark:text-blue-400 hover:underline mb-4 sm:mb-6 inline-flex items-center gap-1 text-sm sm:text-base"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Blog
      </Link>

      {/* Post header */}
      <header className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 leading-tight text-gray-900 dark:text-white">{post.title}</h1>
        
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
          <span className="flex items-center gap-1">
            👁️ {post.views} views
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">
            👍 {post.reactions?.likes || 0} likes
          </span>
          <span className="hidden sm:inline">•</span>
          <ReadingTime content={post.body} />
        </div>

        {post.tags.length > 0 && (
          <TagList tags={post.tags} expandable maxVisible={5} />
        )}
      </header>

      {/* Post content */}
      <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none dark:prose-invert">
        <p className="text-base sm:text-lg leading-relaxed whitespace-pre-wrap text-gray-700 dark:text-gray-300">
          {post.body}
        </p>
      </div>

      {/* Comments section */}
      <Comments comments={commentsData.comments} total={commentsData.total} />

      {/* Post footer */}
      <footer className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link 
            href="/blog" 
            className="text-blue-500 dark:text-blue-400 hover:underline inline-flex items-center gap-1 text-sm sm:text-base"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to all posts
          </Link>
          <div className="flex items-center gap-3 sm:gap-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            <span className="flex items-center gap-1">👍 {post.reactions?.likes || 0}</span>
            <span className="flex items-center gap-1">👎 {post.reactions?.dislikes || 0}</span>
          </div>
        </div>
      </footer>
    </article>
  );
}