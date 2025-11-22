// Serverless function for Vercel
import fetch from "node-fetch";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_TOKEN = process.env.TMDB_TOKEN;

export default async function handler(req, res) {
  // Grab the `endpoint` query param (like movie/popular or discover/movie)
  const endpoint = req.query.endpoint || "movie/popular"; 

  // Build TMDB URL
  const url = `${TMDB_BASE}/${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    // If TMDB returns an error (invalid API key, rate limit, etc.)
    if (!response.ok) {
      const errorData = await response.json();
      console.error("TMDB Error:", errorData);
      return res.status(response.status).json(errorData);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    console.error("TMDB Error:", err);
    res.status(500).json({ error: "Server error" });
  }
}
