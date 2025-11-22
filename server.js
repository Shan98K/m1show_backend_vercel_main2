import express from "express";
import dotenv from "dotenv";
import tmdbHandler from "./api/tmdb.js";

dotenv.config(); // Load .env first


const app = express();

app.get("/api/tmdb", tmdbHandler);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
