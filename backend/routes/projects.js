import express from "express";
import Project from "../models/Project.js";
const router = express.Router();

// Temporary data (later we can move to MongoDB)
// const projects = [
//   {
//     id: 1,
//     title: "Portfolio Website",
//     description: "Built with React and Node.js",
//     github: "https://github.com/yourusername/portfolio",
//   },
//   {
//     id: 2,
//     title: "Todo App",
//     description: "Simple MERN stack CRUD application",
//     github: "https://github.com/yourusername/todo-app",
//   },
//   {
//     id: 3,
//     title: "Weather Dashboard",
//     description: "Weather app using OpenWeather API",
//     github: "https://github.com/yourusername/weather-dashboard",
//   },
// ];

// GET /api/projects
router.get("/", async(req, res) => {
//   res.json(projects);

 try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new project
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);
    const saved = await project.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// DELETE project by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Project not found" });
    res.json({ message: "Project deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// EDIT/UPDATE project by ID
router.put("/:id", async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: "Project not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
