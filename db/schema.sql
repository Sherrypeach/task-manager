-- Run this once against your PostgreSQL database (local or Render) before starting the app.

CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- A couple of seed rows so the app isn't empty on first run.
INSERT INTO tasks (title, done)
VALUES
  ('Design the database schema', true),
  ('Build the Express routes', false)
ON CONFLICT DO NOTHING;
