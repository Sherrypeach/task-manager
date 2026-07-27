const pool = require("../config/db");

// The Model is the only layer allowed to talk to the database.
// Controllers call these functions; they never write raw SQL themselves.

async function getAll() {
  const result = await pool.query(
    "SELECT id, title, done, created_at FROM tasks ORDER BY created_at DESC"
  );
  return result.rows;
}

async function getById(id) {
  const result = await pool.query(
    "SELECT id, title, done, created_at FROM tasks WHERE id = $1",
    [id]
  );
  return result.rows[0] || null;
}

async function create(title) {
  const result = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING id, title, done, created_at",
    [title]
  );
  return result.rows[0];
}

async function updateTitle(id, title) {
  const result = await pool.query(
    "UPDATE tasks SET title = $1 WHERE id = $2 RETURNING id, title, done, created_at",
    [title, id]
  );
  return result.rows[0] || null;
}

async function toggleDone(id) {
  const result = await pool.query(
    "UPDATE tasks SET done = NOT done WHERE id = $1 RETURNING id, title, done, created_at",
    [id]
  );
  return result.rows[0] || null;
}

async function remove(id) {
  const result = await pool.query(
    "DELETE FROM tasks WHERE id = $1 RETURNING id, title, done, created_at",
    [id]
  );
  return result.rows[0] || null;
}

module.exports = { getAll, getById, create, updateTitle, toggleDone, remove };
