import express from "express";
import { userQueue } from "./queue.js";

const app = express();

app.use(express.json());

app.post("/user", async (req, res) => {
  await userQueue.add(
    "createUser",
    {
      user: req.body,
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
    },
  );

  res.json({
    message: "User job added to queue",
  });
});

app.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});