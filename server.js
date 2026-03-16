import "dotenv/config";

import express from "express";

import movieRoutes from "./routes/movieRoutes.js";

const app = express();

const PORT = 3001;

app.use(express.json());

// mount routes
app.use("/api", movieRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
