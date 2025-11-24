import React, { createContext, useContext, useState, useEffect } from 'react';

const PostContext = createContext();

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPostsFromStorage();
  }, []);

  useEffect(() => {
    savePostsToStorage();
  }, [posts]);

  const loadPostsFromStorage = () => {
    const savedPosts = localStorage.getItem('scheduledPosts');
    if (savedPosts) {
      try {
        const parsedPosts = JSON.parse(savedPosts);
        const postsWithDates = parsedPosts.map((post) => ({
          ...post,
          scheduledFor: new Date(post.scheduledFor),
          created: new Date(post.created),
        }));
        setPosts(postsWithDates);
      } catch (error) {
        console.error('Error loading saved posts:', error);
      }
    }
  };

  const savePostsToStorage = () => {
    localStorage.setItem('scheduledPosts', JSON.stringify(posts));
  };

  const addPost = (newPost) => {
    setPosts((prevPosts) => {
      const updated = [...prevPosts, newPost];
      return updated.sort(
        (a, b) => new Date(a.scheduledFor) - new Date(b.scheduledFor)
      );
    });
  };

  const deletePost = (postId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
  };

  const value = {
    posts,
    addPost,
    deletePost,
  };

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
};

