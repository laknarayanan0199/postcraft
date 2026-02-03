'use client';

import ErrorState from '@/components/ErrorState';

export default function Error({ error, reset }) {
  return (
    <ErrorState
      error={error}
      reset={reset}
      icon="📝"
      message="We couldn't load this blog post. This might be a temporary issue."
    />
  );
}
