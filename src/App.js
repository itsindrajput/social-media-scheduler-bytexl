import React from 'react';
import Header from './components/Header';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import { PostProvider } from './context/PostContext';
import { ToastProvider } from './hooks/useToast';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <PostProvider>
        <div className="app-container">
          <Header />
          <div className="content-container">
            <PostForm />
            <PostList />
          </div>
        </div>
      </PostProvider>
    </ToastProvider>
  );
}

export default App;

