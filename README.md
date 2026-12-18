# CloudDesk

Simplifying IT Support, One Ticket at a Time.

CloudDesk is a MERN stack IT Support and Incident Management System. This
repository contains a React frontend and an Express API backed by MongoDB.
Authentication and ticket/incident workflows are not implemented yet.

## Technology

- **Frontend:** React, Vite, JavaScript, Tailwind CSS
- **Backend:** Node.js, Express.js, MongoDB, Mongoose

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB connection URI

## Project structure

```text
client/
  src/
    components/     Reusable UI components
    layouts/        Shared page layouts
    pages/          Page-level views
    services/       API communication
  .env.example
server/
  src/
    config/         Database configuration
    controllers/    Request handlers
    middleware/     Error and 404 handling
    routes/         API routes
  .env.example
.gitignore
```

## Setup

### Backend

In a terminal, configure and start the API:

```sh
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` to your
MongoDB connection string. The example uses a local MongoDB database at
`mongodb://127.0.0.1:27017/clouddesk`. Adjust `PORT` or `CORS_ORIGIN` if needed.

```sh
npm run dev
```

The API starts on port 5000 by default. `npm start` starts it without the
development file watcher.

### Frontend

In a separate terminal:

```sh
cd client
npm install
```

Copy `client/.env.example` to `client/.env` and set `VITE_API_URL` to the
backend origin. The default is `http://localhost:5000`.

```sh
npm run dev
```

Vite prints the local frontend URL when the development server starts. To create
and preview a production build:

```sh
npm run build
npm run preview
```

## Health check

With the backend running, visit `http://localhost:5000/api/health` or run:

```sh
curl http://localhost:5000/api/health
```

The endpoint returns API status, service name, environment, and timestamp. It
does not return credentials or connection strings.

## Environment and secrets

Use the `.env.example` files as templates and keep local `.env` files out of
version control. Do not put credentials in frontend environment variables:
Vite-exposed variables are included in browser code.

## Planned features

- Role-based authentication
- IT support ticket management and assignment
- Priority and status tracking
- Comments and updates
- Dashboard analytics
