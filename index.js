const express = require("express");
const app = express();

app.use(express.json());

let workouts = [];

// Add new workout (POST)
app.post("/api/workouts", (req, res) => {
  const w = req.body;
  if (!w.date || !w.exercise || !w.duration) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  w.id = Date.now().toString();
  workouts.push(w);
  res.status(201).json(w);
});

// Get all workouts (GET)
app.get("/api/workouts", (req, res) => {
  res.json(workouts);
});

// Update a workout (PUT)
app.put("/api/workouts/:id", (req, res) => {
  const id = req.params.id;
  const index = workouts.findIndex(w => w.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Workout not found" });
  }
  workouts[index] = { ...workouts[index], ...req.body };
  res.json(workouts[index]);
});

// Delete a workout (DELETE)
app.delete("/api/workouts/:id", (req, res) => {
  const id = req.params.id;
  const index = workouts.findIndex(w => w.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Workout not found" });
  }
  workouts.splice(index, 1);
  res.json({ message: "Workout deleted" });
});

// Root route
app.get("/", (req, res) => {
  res.send("Fitness Tracker API running!");
});

app.listen(3000, () => console.log("Server running on port 3000"));
