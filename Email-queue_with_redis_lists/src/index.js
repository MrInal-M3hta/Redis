import Redis from 'ioredis';
import express from 'express';

const app = express();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.use(express.json());

const QUEUE_KEY = "queue:emails";

app.post("/email", async (req, res)=>{
  const job ={
    to: req.body.to,
    subject: req.body.subject,
    body: req.body.body || "No content",
    createdAt: new Date().toISOString()
  }
  await redis.lpush(QUEUE_KEY, JSON.stringify(job));
  res.json({ message: "Email job added to queue" },{ queued: "true", job});
});

app.get("/emails/process-one", async(req,res)=>{
    const jobData = await redis.rpop(QUEUE_KEY);
    if (!jobData) {
        return res.json({ message: "No email jobs in queue" });
    }
    const job = JSON.parse(jobData);
    console.log("Processing email job:", job);
    // Simulate email sending here (e.g., using nodemailer)
    res.json({ message: "Email job processed", job });
})

const port = 3000;
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})

/*
    NOTE: This queue implementation is intentionally simple, but it has several disadvantages:
    - No acknowledgment / retry support. If job processing fails, the job is lost after rpop.
    - No dead-letter or failure handling. Failed email jobs cannot be recovered automatically.
    - No concurrency control. Multiple workers can compete and might process jobs without coordination.
    - No rate limiting / scheduling. Jobs are processed one-by-one only when this endpoint is called.
    - Input validation is missing, so malformed requests can still be queued.
    - Redis list jobs are not serialized with metadata for retries, priority, or status tracking.
    - res.json is called with two objects; only the first object is actually sent.
*/