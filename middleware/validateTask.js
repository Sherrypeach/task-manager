// Centralized validation so every entry point (form submissions and the
// JSON API) enforces the same rules instead of trusting client input.

function validateTaskTitle(title) {
  if (title === undefined || title === null) {
    return "Title is required.";
  }
  if (typeof title !== "string") {
    return "Title must be a string.";
  }
  if (title.trim().length === 0) {
    return "Title cannot be empty.";
  }
  if (title.trim().length > 120) {
    return "Title cannot exceed 120 characters.";
  }
  return null;
}

// Used by the JSON API routes — returns a structured 400 on failure.
function validateTaskBody(req, res, next) {
  const error = validateTaskTitle(req.body.title);
  if (error) {
    return res.status(400).json({ error: "Validation failed", detail: { field: "title", message: error } });
  }
  next();
}

module.exports = { validateTaskTitle, validateTaskBody };
