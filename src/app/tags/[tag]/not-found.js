import NotFoundState from '@/components/NotFoundState';

export default function NotFound() {
  return (
    <NotFoundState
      icon="🏷️"
      title="Tag Not Found"
      message="The tag you're looking for doesn't exist or has no posts."
    />
  );
}
