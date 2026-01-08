# Dream Library

A beautiful, dreamy web application for saving and organizing your dreams. Dreams are displayed as books on a library shelf, and you can open each book to flip through pages containing dream information and drawings.

## Features

- **Book-Based Interface**: Dreams are displayed as books on a library shelf with color-coded spines
- **Page-Flipping Animation**: Open books and flip through pages with smooth 3D animations
- **Dream Entry**: Create and edit dreams with title, description, date, mood, and tags
- **Drawing Feature**: Draw visual representations of your dreams using a canvas-based drawing tool
- **Search & Filter**: Search dreams by text, filter by mood or tags
- **Statistics**: View insights about your dreams including mood distribution and tag frequency
- **Export/Import**: Backup your dreams by exporting to JSON and import them back later
- **Local Storage**: All data is stored locally in your browser using IndexedDB

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add a Dream**: Click the "+ New Dream" button to create a new dream entry
2. **View Dreams**: Click on any book in the library to open it and view its contents
3. **Flip Pages**: Use the Previous/Next buttons to navigate through the book pages
4. **Draw**: On the drawing page, use the tools to create a visual representation of your dream
5. **Search**: Use the search bar to find specific dreams
6. **Filter**: Filter dreams by mood or tags
7. **Statistics**: Click the Statistics button to view insights about your dreams
8. **Export/Import**: Use the Export and Import buttons to backup and restore your dream library

## Technology Stack

- **React**: UI framework
- **Vite**: Build tool and dev server
- **Dexie.js**: IndexedDB wrapper for local storage
- **React Router**: Client-side routing
- **HTML5 Canvas**: Drawing functionality
- **CSS 3D Transforms**: Page-flipping and book animations

## Data Storage

All dreams are stored locally in your browser using IndexedDB. Your data never leaves your device. To backup your dreams, use the Export feature to download a JSON file. You can later import this file to restore your dreams.

## Browser Support

This application works best in modern browsers that support:
- IndexedDB
- CSS 3D Transforms
- HTML5 Canvas
- ES6+ JavaScript

## License

This project is open source and available for personal use.
