# React Migration Guide

This guide will help you migrate from the vanilla JavaScript Social Media Scheduler to a React-based application.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Structure](#project-structure)
3. [Installation Steps](#installation-steps)
4. [Key Changes from Vanilla JS to React](#key-changes-from-vanilla-js-to-react)
5. [Running the Application](#running-the-application)
6. [Building for Production](#building-for-production)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting the migration, ensure you have the following installed:

- **Node.js** (version 14.0 or higher)
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)

### Check Your Installation

```bash
node --version
npm --version
```

---

## Project Structure

The React project follows a modern component-based architecture:

```
social-media-scheduler-bytexl/
├── public/
│   ├── index.html          # Main HTML file
│   └── images/             # Static assets (images)
├── src/
│   ├── components/         # React components
│   │   ├── Header.js       # Header component
│   │   ├── PostForm.js     # Post creation form
│   │   ├── PostList.js     # List of scheduled posts
│   │   └── PostCard.js     # Individual post card
│   ├── context/            # React Context API
│   │   └── PostContext.js  # Global post state management
│   ├── hooks/              # Custom React hooks
│   │   └── useToast.js     # Toast notification hook
│   ├── utils/              # Utility functions
│   │   └── helpers.js      # Helper functions (date formatting, etc.)
│   ├── App.js              # Main App component
│   ├── App.css             # App-specific styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json             # Dependencies and scripts
└── MIGRATION_GUIDE.md      # This file
```

---

## Installation Steps

### Step 1: Install Dependencies

Open your terminal in the project root directory and run:

```bash
npm install
```

This will install all required dependencies:
- `react` - React library
- `react-dom` - React DOM rendering
- `react-scripts` - Create React App build tools

### Step 2: Verify Installation

After installation completes, verify that `node_modules` folder was created and check for any errors.

### Step 3: Copy Images (if needed)

Ensure your `public/images/` folder contains:
- `social-media.png` (favicon)
- Any other image assets you're using

---

## Key Changes from Vanilla JS to React

### 1. **Component-Based Architecture**

**Before (Vanilla JS):**
- Single HTML file with inline JavaScript
- Manual DOM manipulation with `createElement()` and `appendChild()`

**After (React):**
- Modular components: `Header`, `PostForm`, `PostList`, `PostCard`
- JSX syntax for declarative UI
- Components are reusable and maintainable

### 2. **State Management**

**Before (Vanilla JS):**
```javascript
let scheduledPosts = [];
let selectedPlatforms = [];
let imageData = null;
```

**After (React):**
```javascript
// Using React Context API
const { posts, addPost, deletePost } = usePosts();

// Using useState hook
const [title, setTitle] = useState('');
const [selectedPlatforms, setSelectedPlatforms] = useState([]);
```

### 3. **Event Handling**

**Before (Vanilla JS):**
```javascript
postForm.addEventListener("submit", handleFormSubmit);
```

**After (React):**
```javascript
<form onSubmit={handleSubmit}>
  {/* form content */}
</form>
```

### 4. **DOM Updates**

**Before (Vanilla JS):**
```javascript
postsList.innerHTML = "";
scheduledPosts.forEach((post) => {
  const postElement = createPostElement(post);
  postsList.appendChild(postElement);
});
```

**After (React):**
```javascript
{posts.map((post) => (
  <PostCard key={post.id} post={post} />
))}
```

### 5. **LocalStorage Integration**

**Before (Vanilla JS):**
- Manual `localStorage.setItem()` and `localStorage.getItem()` calls
- Manual state synchronization

**After (React):**
- Automatic synchronization via `useEffect` hooks
- Centralized in `PostContext`

### 6. **Toast Notifications**

**Before (Vanilla JS):**
- Direct DOM manipulation to create toast elements

**After (React):**
- Custom `useToast` hook with Context API
- Declarative toast rendering

---

## Running the Application

### Development Mode

Start the development server:

```bash
npm start
```

This will:
- Start the development server (usually on `http://localhost:3000`)
- Open your browser automatically
- Enable hot-reloading (changes reflect immediately)

### What to Expect

- The application should look and function exactly like the vanilla JS version
- All features should work: creating posts, scheduling, deleting, image uploads
- LocalStorage persistence should work seamlessly

---

## Building for Production

### Create Production Build

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deploy the Build

The `build/` folder contains static files that can be deployed to:
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use `gh-pages` package
- **Any static hosting service**: Upload the `build` folder contents

### Serve Production Build Locally

To test the production build locally:

```bash
# Install serve globally (one time)
npm install -g serve

# Serve the build folder
serve -s build
```

---

## Troubleshooting

### Issue: `npm install` fails

**Solution:**
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 14+ (`node --version`)

### Issue: Port 3000 is already in use

**Solution:**
- Close other applications using port 3000
- Or set a different port: `PORT=3001 npm start`

### Issue: Images not loading

**Solution:**
- Ensure images are in `public/images/` folder
- Check image paths in `public/index.html`
- Verify image filenames match exactly (case-sensitive)

### Issue: LocalStorage data not persisting

**Solution:**
- Check browser console for errors
- Verify localStorage is enabled in browser settings
- Clear browser cache and try again

### Issue: Styles not applying

**Solution:**
- Ensure `src/index.css` is imported in `src/index.js`
- Check that CSS classes match between components and stylesheet
- Verify no CSS conflicts

### Issue: Toast notifications not showing

**Solution:**
- Ensure `ToastProvider` wraps your app in `App.js`
- Check browser console for React errors
- Verify toast CSS classes are in `index.css`

---

## Key React Concepts Used

### 1. **React Hooks**

- `useState`: Manage component state
- `useEffect`: Handle side effects (localStorage, API calls)
- `useContext`: Access global state
- Custom hooks: Reusable logic (`useToast`)

### 2. **Context API**

- `PostContext`: Manages global post state
- `ToastContext`: Manages toast notifications
- Provides state to all child components

### 3. **Component Lifecycle**

- Components mount, update, and unmount
- `useEffect` replaces lifecycle methods
- Automatic re-renders when state changes

### 4. **JSX Syntax**

- HTML-like syntax in JavaScript
- Must return single parent element (or Fragment)
- Use `className` instead of `class`
- Use `htmlFor` instead of `for`

---

## Migration Checklist

- [x] Install Node.js and npm
- [x] Run `npm install`
- [x] Verify project structure
- [x] Copy images to `public/images/`
- [x] Run `npm start` to test
- [x] Verify all features work:
  - [x] Create posts
  - [x] Upload images
  - [x] Select platforms
  - [x] Schedule posts
  - [x] Delete posts
  - [x] LocalStorage persistence
  - [x] Toast notifications
- [x] Test responsive design
- [x] Build production version (`npm run build`)

---

## Next Steps

### Potential Enhancements

1. **Add Routing**: Use React Router for multiple pages
2. **Add Backend**: Connect to a REST API or GraphQL
3. **Add Authentication**: User login/signup
4. **Add Analytics**: Track post performance
5. **Add More Platforms**: TikTok, Pinterest, etc.
6. **Add Post Templates**: Pre-defined post formats
7. **Add Bulk Operations**: Select and delete multiple posts
8. **Add Export/Import**: Export posts as JSON/CSV

### Learning Resources

- [React Official Documentation](https://react.dev/)
- [React Hooks Guide](https://react.dev/reference/react)
- [Create React App Documentation](https://create-react-app.dev/)

---

## Support

If you encounter any issues during migration:

1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure Node.js version is compatible
4. Review the troubleshooting section above

