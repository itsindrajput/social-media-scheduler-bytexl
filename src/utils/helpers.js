export const formatDateForInput = (date) => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatTimeForInput = (date) => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

export const formatDate = (date) => {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  return new Date(date).toLocaleDateString('en-US', options);
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

export const getPlatformIcon = (platformId) => {
  const icons = {
    twitter: 'fab fa-twitter',
    facebook: 'fab fa-facebook-f',
    instagram: 'fab fa-instagram',
    linkedin: 'fab fa-linkedin-in',
  };
  return icons[platformId] || 'fas fa-globe';
};

export const getPlatformName = (platformId) => {
  const names = {
    twitter: 'Twitter/X',
    facebook: 'Facebook',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
  };
  return names[platformId] || platformId;
};

