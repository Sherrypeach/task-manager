const taskModel = require("../models/taskModel");

// GET /api/tasks
async function list(req, res, next) {
  try {
    const tasks = await taskModel.getAll();
    res.status(200).json({ count: tasks.length, tasks });
  } catch (err) {
    next(err);
  }
}

// GET /api/tasks/:id
async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "Invalid id", detail: "id must be a whole number." });
    }
    const task = await taskModel.getById(id);
    if (!task) {
      return res.status(404).json({ error: "Not found", detail: `No task with id ${id}.` });
    }
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
}

// POST /api/tasks  (title already validated by middleware)
async function create(req, res, next) {
  try {
    const task = await taskModel.create(req.body.title.trim());
    res.status(201).json({ message: "Task created", task });
  } catch (err) {
    next(err);
  }
}

// PUT /api/tasks/:id  (title already validated by middleware)
async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "Invalid id", detail: "id must be a whole number." });
    }
    const task = await taskModel.updateTitle(id, req.body.title.trim());
    if (!task) {
      return res.status(404).json({ error: "Not found", detail: `No task with id ${id}.` });
    }
    res.status(200).json({ message: "Task updated", task });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tasks/:id
async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "Invalid id", detail: "id must be a whole number." });
    }
    const task = await taskModel.remove(id);
    if (!task) {
      return res.status(404).json({ error: "Not found", detail: `No task with id ${id}.` });
    }
    res.status(200).json({ message: "Task deleted", task });
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getOne, create, update, remove };
