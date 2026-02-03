// Skeleton for a single blog card
export function BlogCardSkeleton() {
  return (
    <div className="border rounded-lg p-6 bg-white animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
      <div className="flex gap-3 mb-3">
        <div className="h-4 w-16 bg-gray-200 rounded"></div>
        <div className="h-4 w-16 bg-gray-200 rounded"></div>
        <div className="h-4 w-20 bg-gray-200 rounded"></div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-4/5"></div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className="h-5 w-14 bg-gray-200 rounded-full"></div>
        <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
      </div>
      <div className="h-5 w-24 bg-gray-200 rounded"></div>
    </div>
  );
}

// Skeleton for blog post grid
export function BlogGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(count)].map((_, i) => (
        <BlogCardSkeleton key={i} />
      ))}
    </div>
  );
}

// Skeleton for tag pills
export function TagsSkeleton({ count = 8 }) {
  return (
    <div className="flex flex-wrap gap-2">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="h-7 w-16 bg-gray-200 rounded-full animate-pulse"></div>
      ))}
    </div>
  );
}

// Skeleton for single blog post page
export function BlogPostSkeleton() {
  return (
    <article className="container mx-auto px-4 py-8 max-w-3xl animate-pulse">
      {/* Back link skeleton */}
      <div className="h-5 w-28 bg-gray-200 rounded mb-6"></div>

      {/* Post header skeleton */}
      <header className="mb-8">
        <div className="h-10 bg-gray-200 rounded w-3/4 mb-4"></div>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="h-5 w-24 bg-gray-200 rounded"></div>
          <div className="h-5 w-24 bg-gray-200 rounded"></div>
          <div className="h-5 w-20 bg-gray-200 rounded"></div>
        </div>

        <div className="flex gap-2">
          <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
          <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
          <div className="h-6 w-14 bg-gray-200 rounded-full"></div>
        </div>
      </header>

      {/* Content skeleton */}
      <div className="space-y-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-4/5"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>

      {/* Footer skeleton */}
      <footer className="mt-12 pt-8 border-t">
        <div className="flex items-center justify-between">
          <div className="h-5 w-32 bg-gray-200 rounded"></div>
          <div className="flex gap-4">
            <div className="h-5 w-12 bg-gray-200 rounded"></div>
            <div className="h-5 w-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      </footer>
    </article>
  );
}

// Skeleton for blog listing page
export function BlogListSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl animate-pulse">
      {/* Header skeleton */}
      <header className="mb-12">
        <div className="h-10 bg-gray-200 rounded w-32 mb-4"></div>
        <div className="h-5 bg-gray-200 rounded w-64"></div>
      </header>

      {/* Tags filter skeleton */}
      <div className="mb-8">
        <div className="h-5 bg-gray-200 rounded w-28 mb-3"></div>
        <TagsSkeleton count={8} />
      </div>

      {/* Blog posts grid skeleton */}
      <BlogGridSkeleton count={6} />
    </div>
  );
}

// Skeleton for tag page
export function TagPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl animate-pulse">
      {/* Breadcrumb skeleton */}
      <nav className="mb-6">
        <div className="h-5 w-28 bg-gray-200 rounded"></div>
      </nav>

      {/* Header skeleton */}
      <header className="mb-8">
        <div className="h-9 bg-gray-200 rounded w-72 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded w-32"></div>
      </header>

      {/* Other tags skeleton */}
      <div className="mb-8">
        <div className="h-4 bg-gray-200 rounded w-20 mb-3"></div>
        <TagsSkeleton count={10} />
      </div>

      {/* Posts grid skeleton */}
      <BlogGridSkeleton count={4} />
    </div>
  );
}
