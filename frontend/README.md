# Blog Frontend

A modern React-based frontend for the blog application built with TypeScript, Tailwind CSS, and React Router.

## Features

- **Modern UI**: Built with Tailwind CSS for responsive design
- **Type Safety**: Full TypeScript support
- **Authentication**: JWT-based authentication system
- **Blog Management**: Create, edit, view, and manage blog posts
- **Rich Text Editor**: WYSIWYG editor for blog content
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **React 19** - Latest React with hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # React components
│   ├── auth/           # Authentication components
│   ├── blogs/          # Blog-related components
│   └── editor/         # Rich text editor
├── contexts/           # React contexts
├── services/           # API services
├── types/              # TypeScript type definitions
└── App.tsx            # Main application component
```

## Development

The project uses ESLint for code quality. Make sure to fix any linting errors before committing.

## Building for Production

```bash
npm run build
```

This creates a `build` folder with the production-ready application.
