import { Worker } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis(
  process.env.REDIS_URL || 'redis://localhost:6379'
);

const worker = new Worker(
  "userQueue",
  async (job) => {
    console.log('Processing job:', job.name, job.id, job.data);

    if (job.name === 'createUser') {
      console.log(job.data.user);

      // Save DB
      // Send email
      // Process image
    }
  },
  { connection }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log(`Job ${job.id} failed`, err);
});