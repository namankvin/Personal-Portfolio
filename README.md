# Naman Kumar - Full-Stack Portfolio

## Project overview

This project is a responsive React portfolio connected to a Node.js and Express backend. The backend provides project data through REST API endpoints and stores contact-form submissions in a JSON file.

The frontend retains the routing, responsive layout, theme toggle, project cards, project-detail pages, contact page and custom 404 page from the original React portfolio.

## Technology used

### Frontend

- React
- React Router
- Vite
- JavaScript
- CSS
- Plain `fetch` inside `useEffect`

### Backend

- Node.js
- Express
- CORS
- dotenv
- JSON-file storage

No database, ORM, authentication or external data-fetching library is used.

## Project structure

```text
portfolio/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── config.js
│   └── style.css
├── server/
│   ├── data/
│   │   ├── contact-submissions.json
│   │   └── projects.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .env.example
├── API_TESTS.md
├── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm

## Environment configuration

The real `.env` files are excluded from Git. Create them by copying the example files.

### Backend environment

Create `server/.env`:

```env
PORT=5001
ALLOWED_ORIGIN=http://localhost:5173
DATA_FILE=./data/contact-submissions.json
```

- `PORT` is the Express server port.
- `ALLOWED_ORIGIN` is the frontend origin accepted by CORS.
- `DATA_FILE` is the contact-submission JSON file path relative to the server folder.

### Frontend environment

Create `.env` in the main project folder:

```env
VITE_API_URL=http://localhost:5001
```

## Installation

Install the frontend dependencies from the main project folder:

```bash
npm install
```

Install the backend dependencies:

```bash
cd server
npm install
```

## Running the application

The application uses two terminals.

### Terminal 1 - backend

```bash
cd server
npm run dev
```

The API will run at `http://localhost:5001`.

For normal execution without automatic restarting, use:

```bash
npm start
```

### Terminal 2 - frontend

From the main project folder:

```bash
npm run dev
```

Open the Vite address shown in the terminal, normally `http://localhost:5173`.

## Data storage

Projects are stored only on the backend in `server/data/projects.js`. The React frontend no longer contains a duplicate project-data array.

Valid contact messages are stored in `server/data/contact-submissions.json`. The server creates this file with an empty array if it is missing. JSON-file storage was chosen because it is simple, requires no database and keeps submissions after a server restart.

## API endpoints

### `GET /`

Checks whether the API is running.

Example response - HTTP 200:

```json
{
  "status": "ok"
}
```

### `GET /api/projects`

Returns all portfolio projects.

Example response - HTTP 200:

```json
[
  {
    "id": "filemind",
    "category": "Artificial Intelligence",
    "title": "FileMind AI",
    "description": "An AI-powered local file organizer with semantic search and intelligent file-move planning.",
    "details": "FileMind scans folders, extracts file information, stores metadata and helps users find and organize files using semantic retrieval and intelligent move suggestions.",
    "techStack": ["Python", "FastAPI", "SQLite", "React", "Electron", "Sentence Transformers"],
    "image": "/assets/programming-workspace.webp",
    "link": "https://github.com/namankvin/AI-File-Organizer",
    "liveLink": ""
  }
]
```

The real response contains at least three project objects.

### `GET /api/projects/:id`

Returns the project whose `id` matches the URL parameter.

Example request:

```http
GET /api/projects/filemind
```

An existing ID returns HTTP 200 with the project object. An unknown ID returns HTTP 404:

```json
{
  "error": "Project not found"
}
```

### `POST /api/contact`

Validates and stores a contact submission.

Example request body:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "message": "Hello from the portfolio form."
}
```

Example success response - HTTP 201:

```json
{
  "message": "Message submitted successfully.",
  "submission": {
    "id": "1788080000000",
    "name": "Test User",
    "email": "test@example.com",
    "message": "Hello from the portfolio form.",
    "submittedAt": "2026-08-30T12:00:00.000Z"
  }
}
```

Missing fields or an invalid email return HTTP 400 with a field-specific response:

```json
{
  "field": "email",
  "error": "Enter a valid email address."
}
```

### `GET /api/contact`

Returns every stored contact submission.

Example response - HTTP 200:

```json
[
  {
    "id": "1788080000000",
    "name": "Test User",
    "email": "test@example.com",
    "message": "Hello from the portfolio form.",
    "submittedAt": "2026-08-30T12:00:00.000Z"
  }
]
```

**Security note:** this endpoint intentionally has no authentication because the assignment requires it for verification. It is an open endpoint and would need authentication before use in a real production application.

### Undefined routes

An undefined route returns HTTP 404 with JSON:

```json
{
  "error": "Route not found"
}
```

Malformed JSON and unexpected server errors are handled by centralized error middleware. They return JSON instead of an HTML error page or stack trace, and the server continues running.

## Frontend API behavior

- The Projects page fetches data from `GET /api/projects` inside `useEffect`.
- It displays a loading message while waiting.
- It displays a visible error if the backend is unavailable.
- The project-detail page reads the ID with `useParams` and fetches `GET /api/projects/:id`.
- Unknown project IDs display a clear Project Not Found screen.
- The Contact form sends JSON to `POST /api/contact`.
- Successful submissions clear the form and display confirmation.
- Backend validation messages are displayed to the user.

## API testing

All required success and failure tests are listed in [`API_TESTS.md`](API_TESTS.md). Start the backend before running them.

## Verification commands

Frontend lint check:

```bash
npm run lint
```

Frontend production build:

```bash
npm run build
```

## Screen-recording checklist

The required 2-3 minute recording should show:

1. The backend and frontend running in separate terminals.
2. The Projects page loading data from the live backend.
3. A direct project-detail URL loading correctly after refresh.
4. A successful contact-form submission.
5. The saved submission returned by `GET /api/contact`.
6. The Projects page showing its visible error state after the backend is stopped.
7. Normal project loading again after the backend is restarted.

## AI assistance disclosure

An AI coding assistant was used to help explain, generate, integrate and test parts of the Node.js/Express backend and React API integration. The generated changes were reviewed against the assignment requirements and verified using API, lint and build checks.
