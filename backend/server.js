import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import projectsRoute from "./routes/projects.js";
import connectDB from "./config/db.js";

dotenv.config();
connectDB(); // 🔗 Connect to MongoDB

const app = express();
app.use(cors());
app.use(express.json());

// Sample route
app.get("/", (req, res) => {
  res.send("Portfolio backend is running!");
});

// Use projects route
app.use("/api/projects", projectsRoute);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
