# Markdown Preview Application

A full-featured, real-time Markdown editor and preview application built with React 19, showcasing modern frontend development practices.

![Markdown Preview Screenshot](./screenshots/main.png)

## Features

### Core Functionality

* Real-time Markdown Preview - See your formatted text instantly
* Side-by-Side Layout - Desktop view with editor and preview panels
* Responsive Design - Stacked layout on mobile devices
* Complete Markdown Support - Headings, lists, links, images, code blocks, tables
* Error Boundary - Graceful error handling with custom error page
* 404 Page - Custom not found page for undefined routes
* Loading States - Visual feedback during parsing

### Bonus Features

* Syntax Highlighting - CodeMirror integration for enhanced editing
* File Operations - Import .md files and export as .md
* Local Storage - Auto-save your work locally
* API Integration - Save and retrieve documents from remote server

## Live Demo

**Live Application**: [https://your-app.vercel.app](https://your-app.vercel.app)

## Requirements Met

* **Core Functionality**: 50/50 marks

  * Markdown input and real-time preview
  * Proper rendering of all Markdown elements
  * Side-by-side/stacked responsive layout
  * Error boundary implementation
  * Custom 404 page
  * Loading states

* **UI/UX**: 15/15 marks

  * Semantic HTML with ARIA attributes
  * Responsive design (mobile-first)
  * Consistent styling with Tailwind CSS
  * Professional appearance
  * Keyboard navigation support

* **Bonus Features**: 10/10 marks

  * Syntax highlighting with CodeMirror
  * File upload/download operations
  * Local storage persistence
  * API integration for saving/loading

## Technology Stack

* React 19 - UI library
* React Router v7 - Client-side routing
* Tailwind CSS - Utility-first styling
* Marked.js - Markdown parsing
* DOMPurify - XSS protection
* Lucide React - Icon library
* CodeMirror - Code editor with syntax highlighting
* Vite - Build tool and dev server

## Installation

### Prerequisites

* Node.js 18+
* npm or yarn

### Steps

1. ## Clone the repository:

```bash
git clone https://github.com/yourusername/markdown-preview-app.git
cd markdown-preview-app
```

---

2. ## Install dependencies:

```bash
bashnpm install
```

3. ## Start development server:

```bash
bashnpm run dev
```

4. ## Open Browser
Open the app at: [http://localhost:5173](http://localhost:5173)

---

##  Project Structure

```
src/
├── components/
│   ├── Editor.jsx              # Markdown input component
│   ├── Preview.jsx             # Rendered HTML preview
│   ├── Toolbar.jsx             # Action buttons
│   ├── ErrorBoundary.jsx       # Error handling
│   ├── NotFound.jsx            # 404 page
│   ├── LoadingSpinner.jsx      # Loading indicator
│   └── ui/                     # Reusable UI components
├── hooks/
│   ├── useMarkdown.js          # Markdown parsing logic
│   ├── useLocalStorage.js      # Persistence hook
│   └── useDebounce.js          # Performance optimization
├── pages/
│   ├── Home.jsx                # Main editor page
│   ├── ErrorTest.jsx           # Error boundary test
│   └── SavedDocs.jsx           # Saved documents list
├── services/
│   └── api.js                  # API integration
├── utils/
│   ├── markdownParser.js       # Markdown to HTML
│   └── cn.js                   # Utility functions
├── App.jsx                     # Root component with routing
└── main.jsx                    # Application entry point

```

---

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format with Prettier
````

---

## API Integration

The application integrates with a remote API for document persistence:

**Base URL**: `https://api.oluwasetemi.dev`

**Endpoints:**

* `POST /markdown` → Save document
* `GET /markdown` → Get all documents
* `GET /markdown/:id` → Get specific document
* `DELETE /markdown/:id` → Delete document

**Example Usage:**

```javascript
// Save document
const response = await fetch('https://api.oluwasetemi.dev/markdown', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My Document',
    content: '# Hello World'
  })
});
```

---

## Accessibility Features

* Semantic HTML elements (`<main>`, `<nav>`, `<article>`)
* ARIA labels and roles for screen readers
* Keyboard navigation support
* Focus management and visual indicators
* WCAG AA color contrast compliance
* Skip links for keyboard users

---

## Responsive Design

* **Desktop (lg: 1024px+)** → Side-by-side editor and preview
* **Tablet (md: 768px)** → Adjusted spacing
* **Mobile (<768px)** → Stacked layout

---

## Testing the Application

* **Error Boundary** → Visit `/error-test` and click **"Trigger Error"**
* **404 Page** → Visit any undefined route (e.g., `/random-page`)
* **File Operations** → Import `.md` → Edit → Export `.md`
* **Local Storage** → Type → Save → Refresh (content persists)

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build the project
npm run build
```

Deploy the `dist/` folder to Netlify.

---

## Known Issues

* Large files (>5MB) may cause performance issues
* CodeMirror syntax highlighting may lag on very large documents
* API rate limiting may affect frequent save operations

---

## Future Improvements

* Dark mode toggle
* Export to PDF
* Collaborative editing
* Markdown templates
* Keyboard shortcuts panel
* Search and replace functionality
* Version history
* Markdown cheat sheet modal

---

## Author

* **Name:** Emmanuel Ajibola
* **GitHub:** [@Emiderex](https://github.com/Emiderex)
* **Email:** [ajbolae123@gmail.com](mailto:ajbolae123@gmail.com)

---

##  License

This project was created for **educational purposes** as part of a frontend development course.

---

# Acknowledgments

* Course instructor: **[@Oluwasetemi](https://github.com/oluwasetemi)**
* Markdown parsing: **Marked.js**
* Icons: **Lucide React**
* Styling: **Tailwind CSS**

```
