const express = require("express");

const router = express.Router();
const {createTask, getTask, getTaskById } = require("../controllers/taskController")

router.post("/", createTask)
router.get("/", getTask)
router.get("/:id", getTaskById)

module.exports = router