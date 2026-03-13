# comp3385-react

This is a simple ReactJS demo that displays movies from [The Movie Database (TMDB) API](https://developer.themoviedb.org/).

## Project Setup

In order to run this demo, sign up for an account on [The Movie Database (TMDB) API Developer portal](https://developer.themoviedb.org/).

Copy the `.env.sample` file to `.env` and update the environmental variable `VITE_TMDB_API_KEY` with your API Key for your account.

Next run:

```sh
npm install
```

### Compile and Hot-Reload for Development

You can start the development server by running:

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Preview Production Build

```sh
npm run preview
```

## Features

- **Movie Browsing**: Displays now playing movies from TMDB API
- **Movie Search**: Search movies by title
- **Movie Details**: View detailed information about a specific movie
- **Routing**: Client-side routing with React Router
- **State Management**: React Context API for global state
- **Styling**: Bootstrap 5 with custom SCSS
- **TypeScript**: Full TypeScript support with type definitions

## Technology Stack

- React 18
- TypeScript
- Vite
- React Router v6
- Bootstrap 5
- SCSS
- TMDB API

## Project Structure

```
src/
├── assets/          # Static assets (images, logos)
├── components/      # Reusable React components
│   └── MovieCard.tsx
├── context/         # React Context for state management
│   └── AppContext.tsx
├── scss/            # SCSS styles
│   └── styles.scss
├── types/           # TypeScript type definitions
│   └── movie.ts
├── views/           # Page components
│   ├── AboutView.tsx
│   ├── HomeView.tsx
│   ├── MovieDetailsView.tsx
│   └── MoviesView.tsx
├── App.tsx          # Main app component with routing
└── main.tsx         # Application entry point
```
