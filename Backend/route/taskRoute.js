const express = require("express");

const router = express.Router();
const {createTask, getTask, getTaskById, getTaskByPage } = require("../controllers/taskController")

router.post("/", createTask)
router.get("/", getTask)
router.get("/:id", getTaskById)
router.get("/:page/:size", getTaskByPage)

module.exports = router