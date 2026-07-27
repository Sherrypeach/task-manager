# Task Manager — MVC + REST API

A full-stack task manager built with **Node.js**, **Express**, and **PostgreSQL**, following strict **MVC architecture**. The same data layer powers both a server-rendered UI and a versioned JSON REST API.

## Architecture

```
routes/        → maps HTTP verbs + paths to controller functions
controllers/    → viewController.js (renders pages) and apiController.js (returns JSON)
models/        → the ONLY layer that talks to PostgreSQL
views/         → EJS templates — receive data, never fetch it themselves
middleware/    → shared input validation used by both controllers
config/        → database connection (works locally and on Render)
```

Both controllers call the same `models/taskModel.js` — the Model doesn't know or care whether the caller wants HTML or JSON. That separation is deliberate: it's the same discipline used when guiding AI-assisted code generation, keeping each layer responsible for exactly one thing.

## Features

- Server-rendered task list (`/`) with add / complete / delete
- REST API at `/api/tasks` (`GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id`)
- Centralized input validation shared between the form and the API
- Proper HTTP status codes (`200`, `201`, `400`, `404`, `500`) and structured JSON errors
- Parameterized SQL everywhere — no string-concatenated queries

## Local setup

1. **Clone and install**
   ```bash
   git clone https://github.com/<your-username>/task-manager.git
   cd task-manager
   npm install
   ```

2. **Create your database**
   ```sql
   CREATE DATABASE task_manager;
   ```

3. **Load the schema**
   ```bash
   psql -U postgres -d task_manager -f db/schema.sql
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # then edit .env with your local PostgreSQL credentials
   ```

5. **Run it**
   ```bash
   npm start
   ```
   Visit `http://localhost:3000`.

## REST API reference

| Method | Endpoint         | Body                      | Success | Errors |
|--------|------------------|---------------------------|---------|--------|
| GET    | `/api/tasks`     | —                         | 200     | —      |
| GET    | `/api/tasks/:id` | —                         | 200     | 400, 404 |
| POST   | `/api/tasks`     | `{ "title": "string" }`   | 201     | 400    |
| PUT    | `/api/tasks/:id` | `{ "title": "string" }`   | 200     | 400, 404 |
| DELETE | `/api/tasks/:id` | —                         | 200     | 400, 404 |

Example:
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write integration tests"}'
```

## Deploying to Render

1. Push this repo to GitHub.
2. In Render: **New + → Web Service**, connect this repo.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add a **PostgreSQL** instance in Render (New + → PostgreSQL), then copy its **Internal Database URL**.
6. In the Web Service's **Environment** tab, add:
   - `DATABASE_URL` = the Internal Database URL from step 5
   - `NODE_ENV` = `production`
7. Once deployed, run `db/schema.sql` against the Render database once (via Render's **psql** shell or a local `psql` connection using the **External Database URL**) to create the table.

## Tech stack

Node.js · Express · PostgreSQL (`pg`) · EJS · MVC architecture · REST API design
