const API_BASE_URL = 'https://dummyjson.com';

const POSTS_PER_PAGE = 10;

/**
 * Calculate reading time for content
 */
export function calculateReadingTime(content) {
  const wordsPerMinute = 200;
  const text = content || '';
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Transform API post to our format
 */
function transformPost(post) {
  return {
    id: post.id,
    slug: post.id.toString(),
    title: post.title,
    body: post.body,
    excerpt: post.body.substring(0, 150) + '...',
    tags: post.tags || [],
    reactions: post.reactions,
    views: post.views,
    userId: post.userId,
    readingTime: calculateReadingTime(post.body),
  };
}

/**
 * Fetch posts with pagination
 */
export async function getPaginatedPosts(page = 1, limit = POSTS_PER_PAGE) {
  try {
    const skip = (page - 1) * limit;
    const res = await fetch(`${API_BASE_URL}/posts?limit=${limit}&skip=${skip}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error('Failed to fetch posts');
    }

    const data = await res.json();

    return {
      posts: data.posts.map(transformPost),
      total: data.total,
      skip: data.skip,
      limit: data.limit,
      totalPages: Math.ceil(data.total / limit),
      currentPage: page,
    };
  } catch (error) {
    console.error('Error fetching posts:', error);
    return {
      posts: [],
      total: 0,
      skip: 0,
      limit,
      totalPages: 0,
      currentPage: page,
    };
  }
}

/**
 * Fetch all posts from API (for static generation)
 */
export async function getAllPosts() {
  try {
    const res = await fetch(`${API_BASE_URL}/posts?limit=0`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error('Failed to fetch posts');
    }

    const data = await res.json();
    return data.posts.map(transformPost);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

/**
 * Get post by ID
 */
export async function getPostById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const post = await res.json();
    return transformPost(post);
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

/**
 * Get all unique tags from posts
 */
export async function getAllTags() {
  const posts = await getAllPosts();
  const tagsSet = new Set();

  posts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });

  return Array.from(tagsSet).sort();
}

/**
 * Get posts filtered by tag
 */
export async function getPostsByTag(tag) {
  try {
    const res = await fetch(`${API_BASE_URL}/posts/tag/${tag}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      // Fallback to filtering all posts
      const posts = await getAllPosts();
      return posts.filter((post) =>
        post.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
      );
    }

    const data = await res.json();

    return data.posts.map((post) => ({
      id: post.id,
      slug: post.id.toString(),
      title: post.title,
      body: post.body,
      excerpt: post.body.substring(0, 150) + '...',
      tags: post.tags || [],
      reactions: post.reactions,
      views: post.views,
      userId: post.userId,
      readingTime: calculateReadingTime(post.body),
    }));
  } catch (error) {
    console.error('Error fetching posts by tag:', error);
    return [];
  }
}

/**
 * Search posts
 */
export async function searchPosts(query) {
  try {
    const res = await fetch(`${API_BASE_URL}/posts/search?q=${encodeURIComponent(query)}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return [];
    }

    const data = await res.json();

    return data.posts.map((post) => ({
      id: post.id,
      slug: post.id.toString(),
      title: post.title,
      body: post.body,
      excerpt: post.body.substring(0, 150) + '...',
      tags: post.tags || [],
      reactions: post.reactions,
      views: post.views,
      userId: post.userId,
      readingTime: calculateReadingTime(post.body),
    }));
  } catch (error) {
    console.error('Error searching posts:', error);
    return [];
  }
}

/**
 * Get comments for a post
 */
export async function getPostComments(postId) {
  try {
    const res = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return { comments: [], total: 0 };
    }

    const data = await res.json();

    return {
      comments: data.comments.map((comment) => ({
        id: comment.id,
        body: comment.body,
        postId: comment.postId,
        likes: comment.likes,
        user: {
          id: comment.user.id,
          username: comment.user.username,
          fullName: comment.user.fullName,
        },
      })),
      total: data.total,
    };
  } catch (error) {
    console.error('Error fetching comments:', error);
    return { comments: [], total: 0 };
  }
}
