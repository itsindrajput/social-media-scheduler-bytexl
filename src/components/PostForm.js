import React, { useState, useRef, useEffect } from 'react';
import { usePosts } from '../context/PostContext';
import { useToast } from '../hooks/useToast';
import { formatDateForInput, formatTimeForInput, generateId } from '../utils/helpers';

const PLATFORMS = [
  { id: 'twitter', name: 'Twitter/X', icon: 'fab fa-twitter' },
  { id: 'facebook', name: 'Facebook', icon: 'fab fa-facebook-f' },
  { id: 'instagram', name: 'Instagram', icon: 'fab fa-instagram' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'fab fa-linkedin-in' },
];

const PostForm = () => {
  const { addPost } = usePosts();
  const { showToast } = useToast();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageData, setImageData] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  
  const imageUploadRef = useRef(null);
  const imagePreviewRef = useRef(null);

  useEffect(() => {
    setDefaultDateAndTime();
  }, []);

  const setDefaultDateAndTime = () => {
    const today = new Date();
    const formattedDate = formatDateForInput(today);
    setScheduleDate(formattedDate);

    const nextHour = new Date(today);
    nextHour.setHours(nextHour.getHours() + 1);
    nextHour.setMinutes(Math.ceil(nextHour.getMinutes() / 15) * 15);
    const formattedTime = formatTimeForInput(nextHour);
    setScheduleTime(formattedTime);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match('image.*')) {
      showToast('Please select an image file', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target.result;
      setImageData(result);
      if (imagePreviewRef.current) {
        imagePreviewRef.current.style.backgroundImage = `url(${result})`;
        imagePreviewRef.current.classList.add('has-image');
      }
    };
    reader.readAsDataURL(file);
  };

  const togglePlatform = (platformId) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((id) => id !== platformId)
        : [...prev, platformId]
    );
  };

  const validateForm = () => {
    if (!title.trim()) {
      showToast('Please enter a title for your post', 'error');
      return false;
    }

    if (!content.trim()) {
      showToast('Please enter content for your post', 'error');
      return false;
    }

    if (selectedPlatforms.length === 0) {
      showToast('Please select at least one platform', 'error');
      return false;
    }

    if (!scheduleDate || !scheduleTime) {
      showToast('Please select both date and time', 'error');
      return false;
    }

    const [year, month, day] = scheduleDate.split('-').map(Number);
    const [hours, minutes] = scheduleTime.split(':').map(Number);
    const scheduledDate = new Date(year, month - 1, day, hours, minutes);

    if (scheduledDate.getTime() < Date.now()) {
      showToast('Cannot schedule posts in the past', 'error');
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const [year, month, day] = scheduleDate.split('-').map(Number);
    const [hours, minutes] = scheduleTime.split(':').map(Number);
    const scheduledFor = new Date(year, month - 1, day, hours, minutes);

    const newPost = {
      id: generateId(),
      title: title.trim(),
      content: content.trim(),
      image: imageData,
      platforms: [...selectedPlatforms],
      scheduledFor: scheduledFor,
      created: new Date(),
    };

    addPost(newPost);
    showToast('Post scheduled successfully!');

    // Reset form
    setTitle('');
    setContent('');
    setImageData(null);
    setSelectedPlatforms([]);
    setDefaultDateAndTime();
    
    if (imagePreviewRef.current) {
      imagePreviewRef.current.style.backgroundImage = 'none';
      imagePreviewRef.current.classList.remove('has-image');
    }
    
    if (imageUploadRef.current) {
      imageUploadRef.current.value = '';
    }
  };

  return (
    <div className="form-container">
      <h2>Create Post</h2>
      <div className="post-form">
        <h3>Create New Post</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="postTitle">Title</label>
            <input
              type="text"
              id="postTitle"
              placeholder="Enter post title"
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="postContent">Content</label>
            <textarea
              id="postContent"
              placeholder="What's on your mind?"
              rows="4"
              className="input-field"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="postImage">Image (optional)</label>
            <div className="image-upload-container">
              <div
                ref={imagePreviewRef}
                id="imagePreview"
                className="image-preview"
              />
              <div className="upload-button-container">
                <label
                  htmlFor="imageUpload"
                  className="upload-button"
                >
                  <i className="fas fa-cloud-upload-alt"></i>
                  Upload Image
                </label>
                <input
                  ref={imageUploadRef}
                  type="file"
                  id="imageUpload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  hidden
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Platforms</label>
            <div className="platform-selector">
              {PLATFORMS.map((platform) => (
                <button
                  key={platform.id}
                  type="button"
                  className={`platform-button ${
                    selectedPlatforms.includes(platform.id) ? 'selected' : ''
                  }`}
                  onClick={() => togglePlatform(platform.id)}
                >
                  <i className={platform.icon}></i> {platform.name}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Schedule Date & Time</label>
            <div className="date-time-container">
              <div className="date-input-container">
                <label htmlFor="scheduleDate" className="input-label">
                  Date
                </label>
                <input
                  type="date"
                  id="scheduleDate"
                  className="input-field"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  required
                />
              </div>
              <div className="time-input-container">
                <label htmlFor="scheduleTime" className="input-label">
                  Time
                </label>
                <input
                  type="time"
                  id="scheduleTime"
                  className="input-field"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="schedule-button">
            Schedule Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostForm;

