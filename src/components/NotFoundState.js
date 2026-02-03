import Link from 'next/link';

export default function NotFoundState({
  title = "Not Found",
  message = "The content you're looking for doesn't exist or may have been removed.",
  icon = "🔍",
  backLink = "/blog",
  backText = "Browse All Posts"
}) {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl text-center">
      <div className="mb-8">
        <span className="text-6xl">{icon}</span>
      </div>
      
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        {title}
      </h1>
      
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        {message}
      </p>

      <Link
        href={backLink}
        className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
      >
        {backText}
      </Link>
    </div>
  );
}
