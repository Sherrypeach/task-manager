const taskModel = require("../models/taskModel");
const { validateTaskTitle } = require("../middleware/validateTask");

// GET /
async function renderIndex(req, res, next) {
  try {
    const tasks = await taskModel.getAll();
    res.render("index", { tasks, error: null });
  } catch (err) {
    next(err);
  }
}

// POST /tasks
async function createTask(req, res, next) {
  try {
    const error = validateTaskTitle(req.body.title);
    if (error) {
      const tasks = await taskModel.getAll();
      return res.status(400).render("index", { tasks, error });
    }
    await taskModel.create(req.body.title.trim());
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

// POST /tasks/:id/toggle
async function toggleTask(req, res, next) {
  try {
    await taskModel.toggleDone(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

// POST /tasks/:id/delete
async function deleteTask(req, res, next) {
  try {
    await taskModel.remove(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = { renderIndex, createTask, toggleTask, deleteTask };
