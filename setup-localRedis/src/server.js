import Redis from "ioredis";
import express from "express";
import mongoose from "mongoose";

const app = express();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.get("/redis", async (req, res) => {
    const reply = await redis.ping();
    res.json({ message: `Redis says: ${reply}` });
});

app.get("/counter", async (req, res) => {
  const count = await redis.incr("counter");
  res.send(`Hello! This page has been visited ${count} times.`);
});

app.get("/mongo", async (req, res) =>{
  const url = process.env.MONGODB_URL || "mongodb://localhost:27017";

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(url);
  }
  res.json({ message: "Connected to MongoDB successfully!", database: mongoose.connection.name });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});