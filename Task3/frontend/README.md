# SETA Task 3 - Frontend React Application

A modern React frontend application built with Vite, Redux Toolkit, and Bootstrap for the SETA programming test.

## 🚀 Features

- **React 18** with Vite for fast development
- **Redux Toolkit** for state management  
- **Bootstrap** for responsive UI components
- **React Paginate** for elegant pagination
- **ES6+ syntax** throughout the application
- **Component-based architecture** with modular CSS
- **Form validation** with character limits
- **Toast notifications** for user feedback


## 🛠️ Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd Task3/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:5173
   ```

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Features Implemented

### Core Functionality
- ✅ **Posts List**: Display all posts with pagination
- ✅ **Create Post**: Add new posts with validation
- ✅ **Edit Post**: Update existing posts
- ✅ **Delete Post**: Remove posts with confirmation
- ✅ **Search**: Filter posts by title/content

### UI/UX Features
- ✅ **Responsive Design**: Works on all devices
- ✅ **Clean Interface**: Simple, professional design
- ✅ **Form Validation**: Title (100 chars) and content (2000 chars) limits
- ✅ **Character Counters**: Real-time validation feedback
- ✅ **Toast Notifications**: Success/error messages
- ✅ **Loading States**: User feedback during API calls

### Technical Features
- ✅ **Redux State Management**: Centralized state with Redux Toolkit
- ✅ **API Integration**: RESTful API calls with error handling
- ✅ **Modern React**: Hooks, functional components
- ✅ **ES6+ Syntax**: Arrow functions, async/await, destructuring
- ✅ **Component Modularity**: Reusable components with CSS modules

## 🔧 Configuration

The application connects to the backend API running on `http://localhost:3000`. Update the API base URL in `src/config/apiBaseConfig.js` if needed.

## 📱 Pages

- **Home** (`/`) - Posts list with search and pagination
- **Create Post** (`/create`) - Add new post form
- **Edit Post** (`/edit/:id`) - Edit existing post form

## 🎨 Styling

- **Bootstrap 5** for responsive grid and components
- **CSS Modules** for component-specific styling
- **Clean, minimalist design** without distracting colors
- **Professional appearance** suitable for business use
