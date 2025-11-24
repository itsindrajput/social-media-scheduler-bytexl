import React from 'react';
import { usePosts } from '../context/PostContext';
import { useToast } from '../hooks/useToast';
import { formatDate, getPlatformIcon, getPlatformName } from '../utils/helpers';

const PostCard = ({ post }) => {
  const { deletePost } = usePosts();
  const { showToast } = useToast();

  const handleDelete = () => {
    deletePost(post.id);
    showToast('Post deleted successfully!');
  };

  return (
    <div className="post-card" data-post-id={post.id}>
      <div className="post-header">
        <div className="post-title">{post.title}</div>
        <div className="post-date">{formatDate(post.scheduledFor)}</div>
      </div>

      <div className="post-content">{post.content}</div>

      {post.image && (
        <div
          className="post-image"
          style={{ backgroundImage: `url(${post.image})` }}
        />
      )}

      <div className="post-platforms">
        {post.platforms.map((platform) => (
          <span key={platform} className="platform-tag">
            <i className={getPlatformIcon(platform)}></i>
            {getPlatformName(platform)}
          </span>
        ))}
      </div>

      <div className="post-actions">
        <button
          className="delete-post-button"
          title="Delete post"
          onClick={handleDelete}
        >
          <i className="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>
  );
};

export default PostCard;

