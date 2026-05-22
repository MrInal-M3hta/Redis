# Redis Demo Repository

This repository contains several Redis-related Node.js examples and demos.
Each subfolder is a separate Redis project illustrating a different pattern.

## Projects

- ` pub-sub`
  - Redis Pub/Sub example with `express` and `ioredis`.
  - `npm start` runs `src/index.js`.
  - `npm run dev` runs `src/subscriber.js`.

- `BullMQ`
  - Job queue example using `bullmq`, `express`, and `ioredis`.
  - `npm start` runs the main app.
  - `npm run worker` starts the worker.

- `Email-queue_with_redis_lists`
  - Email queue implementation using Redis lists.
  - `npm start` runs the app.

- `redisOTP-login-with-TTL`
  - OTP login flow using Redis with TTL for verification codes.
  - `npm start` runs `src/index.js`.

- `setup-localRedis`
  - Local Redis setup example with Express and Redis.
  - Includes `mongoose` for Mongo-related examples.
  - `npm start` runs the app.

- `site-banner`
  - Site banner demo using Redis.
  - `npm start` runs `src/index.js`.

- `user-profile`
  - User profile storage example using Redis key/value storage.
  - `npm start` runs `src/index.js`.

## Running Redis locally

Use Docker Compose to start a local Redis instance:

```bash
docker compose up 
```

This starts Redis on port `6379` with append-only persistence enabled.

## Notes

- Each project is independent and has its own `package.json`.
- Install dependencies inside each subfolder before running the project:

```bash
cd <project-folder>
npm install
```

- If the ` pub-sub` folder path appears with a leading space in your file system, keep that exact folder name when navigating from the terminal.
