# PhotoLibrary

PhotoLibrary is an Angular 21 application for browsing a photo feed, viewing photo details, and managing favorites.

## Features

- Browse photos in a scrollable gallery.
- Infinite loading behavior to fetch additional photos while scrolling.
- View individual photos via route-based detail pages.
- Mark and manage favorite photos.
- Includes a dedicated not-found page for unknown routes.

## Tech stack

- Angular 21 (standalone components)
- Angular Material
- RxJS
- Vitest for unit tests
- ESLint + Prettier for code quality and formatting

## Getting started

### Prerequisites

- Node.js 20+
- npm 11+

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm start
```

Then open `http://localhost:4200/` in your browser.

## Scripts

- `npm start` - start the development server.
- `npm run build` - build the project.
- `npm run watch` - build in watch mode using development configuration.
- `npm test` - run unit tests with Vitest.
- `npm run lint` - run ESLint.
- `npm run format` - format files with Prettier.
- `npm run format:check` - verify formatting with Prettier.

## Project structure

- `src/app/features/photos` - gallery listing and infinite-scroll behavior.
- `src/app/features/view-photo` - single photo page.
- `src/app/features/favourites` - favorites page.
- `src/app/shared` - shared components and services (API and favorites handling).
- `src/app/core` - app-wide configuration, error handling, and layout.

## Routing overview

- `/` and `/photos` -> gallery.
- `/photos/:photoId` -> photo detail.
- `/favorites` -> favorites.
- Any unknown path -> not-found page.
