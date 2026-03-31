# Cinema Guru

A pocket movie app built with React where you can track your favorite movies and set up a watch later list.

## Description

Cinema Guru is a React application that allows users to:
- Browse movies from a database
- Search and filter movies by title, year range, genre, and sort order
- Add movies to a personal favorites list
- Add movies to a watch later list
- View recent activity

## Technologies Used

- **React 18** — UI library
- **Vite** — Build tool and dev server
- **React Router DOM v7** — Client-side routing
- **Axios** — HTTP requests to the backend API
- **Font Awesome** — Icons
- **JWT Authentication** — Token-based auth stored in `localStorage`

## Project Structure

```
src/
├── App.jsx
├── App.css
├── main.jsx
├── assets/
├── components/
│   ├── Activity.jsx
│   ├── components.css
│   ├── general/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SelectInput.jsx
│   │   └── general.css
│   ├── movies/
│   │   ├── Filter.jsx
│   │   ├── MovieCard.jsx
│   │   ├── Tag.jsx
│   │   └── movies.css
│   └── navigation/
│       ├── Header.jsx
│       ├── SideBar.jsx
│       └── navigation.css
└── routes/
    ├── auth/
    │   ├── Authentication.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   └── auth.css
    └── dashboard/
        ├── Dashboard.jsx
        ├── Favorites.jsx
        ├── HomePage.jsx
        ├── WatchLater.jsx
        └── dashboard.css
```

## Requirements

- Node.js >= 18
- Docker & Docker Compose (for backend)
- Yarn package manager

## Setup

### 1. Start the Backend

```bash
cd holbertonschool-cinema-guru-API
docker-compose build --no-cache --force-rm
docker-compose up
```

The API will be available at `http://localhost:8000`.

### 2. Install Dependencies

```bash
yarn install
```

### 3. Run the App

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Authentication
- Sign In / Sign Up with username and password
- JWT tokens stored in `localStorage`
- Auto-login on page refresh if token is valid

### Home Page
- Browse all available movies
- Filter by title search, min/max year, genre tags, and sort order
- Load more movies with pagination

### Favorites
- View all movies you've marked as favorites
- Click the ★ icon on any movie card to add/remove from favorites

### Watch Later
- View all movies in your watch later list
- Click the ⏱ icon on any movie card to add/remove from watch later

### Sidebar
- Hover to expand with navigation labels and recent activity

## Author

Holberton School — Cinema Guru Project
