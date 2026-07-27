const express = require("express");
const router = express.Router();
const apiController = require("../controllers/apiController");
const { validateTaskBody } = require("../middleware/validateTask");

router.get("/tasks", apiController.list);
router.get("/tasks/:id", apiController.getOne);
router.post("/tasks", validateTaskBody, apiController.create);
router.put("/tasks/:id", validateTaskBody, apiController.update);
router.delete("/tasks/:id", apiController.remove);

module.exports = router;
