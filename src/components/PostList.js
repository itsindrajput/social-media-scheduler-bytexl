import React from 'react';
import { usePosts } from '../context/PostContext';
import PostCard from './PostCard';

const PostList = () => {
  const { posts } = usePosts();

  return (
    <div className="posts-container">
      <h2>Scheduled Posts</h2>
      <div className="posts-list-container">
        {posts.length === 0 ? (
          <div className="empty-posts-message">
            No posts scheduled. Create your first post!
          </div>
        ) : (
          <div className="posts-list">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostList;

