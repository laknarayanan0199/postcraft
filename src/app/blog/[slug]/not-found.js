import NotFoundState from '@/components/NotFoundState';

export default function NotFound() {
  return (
    <NotFoundState
      icon="📝"
      title="Post Not Found"
      message="The blog post you're looking for doesn't exist or may have been removed."
    />
  );
}
