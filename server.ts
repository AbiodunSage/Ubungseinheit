import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock data for the fitness app
  const workoutHistory = [
    { 
      id: 1,
      title: 'Heavy Legs & Glutes', 
      date: 'Monday, Oct 23 • 08:15 AM', 
      duration: '72 min', 
      intensity: '+12%',
      volume: '14.2k kg',
      type: 'Strength',
      isPB: true
    },
    { 
      id: 2,
      title: 'Zone 2 Recovery Run', 
      date: 'Sunday, Oct 22 • 05:45 PM', 
      duration: '45:12', 
      intensity: 'Consistent',
      type: 'Cardio',
      color: 'text-tertiary'
    },
    { 
      id: 3,
      title: 'Push Day: Chest/Triceps', 
      date: 'Friday, Oct 20 • 06:30 PM', 
      duration: '58:30', 
      intensity: '+8%',
      type: 'Strength',
      color: 'text-primary'
    }
  ];

  // API routes
  app.get("/api/history", (req, res) => {
    res.json(workoutHistory);
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      avgMetabolicLoad: "84%",
      monthlyStatus: "+12.4%",
      weeklyGoalProgress: 80,
      sessionsCompleted: 5
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
