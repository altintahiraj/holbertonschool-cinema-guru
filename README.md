# Holberton School Cinema Guru

Full-stack movie tracker built for the Holberton School React project.

## Features

- JWT authentication (`login` / `register`)
- Advanced movie search with filters and sorting
- Favorites list
- Watch later list
- Recent activity sidebar

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Axios, Font Awesome
- **Backend:** Express, PostgreSQL, Sequelize, Docker Compose

## Project Structure

```text
holbertonschool-cinema-guru/
├── backend/
└── frontend/
```

## Run the project

### 1. Start the backend

```bash
cd backend
docker compose up --build
```

Backend URL: `http://localhost:8000`

### 2. Start the frontend

```bash
cd frontend
yarn install
yarn dev
```

Frontend URL: `http://localhost:3000`

## Submission note

This project is ready for **manual QA review** after verifying the UI flows locally.
