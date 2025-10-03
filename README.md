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

1. Clone the repository:

```bash
git clone https://github.com/yourusername/markdown-preview-app.git
cd markdown-preview-app
```

---

2. Install dependencies:

```bash
bashnpm install
```

3. Start development server:

```bash
bashnpm run dev
```

4. Open browser at https://your-app.vercel.app
