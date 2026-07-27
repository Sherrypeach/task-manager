const express = require("express");
const router = express.Router();
const viewController = require("../controllers/viewController");

router.get("/", viewController.renderIndex);
router.post("/tasks", viewController.createTask);
router.post("/tasks/:id/toggle", viewController.toggleTask);
router.post("/tasks/:id/delete", viewController.deleteTask);

module.exports = router;
