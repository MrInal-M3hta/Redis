import Redis from "ioredis";

const subscriber = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

subscriber.subscribe("notifications", (err, count) => {
  if (err) {
    console.error("Failed to subscribe: %s", err.message);
    return;
  } else {
    console.log(`Subscribed successfully! This client is currently subscribed to ${count} channels.`);
  }
});

subscriber.on("message", (channel, message) => {
  console.log("Received on ", channel, ": ", JSON.parse(message));
});

/*
Meaning:
    "When Redis gives me a Pub/Sub message,
    run this function"
*/

/*
Events in Redis : 

BASIC SYNTAX:
    redis.on("eventName", callback)
Meaning: "When this event happens,run this function"

Important Events:
    - connect: Emitted when a connection is established to the Redis server.
    - ready: Emitted when the Redis client is ready to use (after connection and authentication).
    - error: Emitted when an error occurs with the Redis client.
    - close: Emitted when the connection to the Redis server is closed.
    - reconnecting: Emitted when the client is trying to reconnect after a disconnection.
    - end: Emitted when the Redis client has fully closed and will not attempt to reconnect.

🧠 Example Usage:

import Redis from "ioredis";

const redis = new Redis();

redis.on("connect", () => {
   console.log("Connected");
});

redis.on("ready", () => {
   console.log("Ready");
});

redis.on("error", (err) => {
   console.log("Error:", err.message);
});

redis.on("close", () => {
   console.log("Closed");
});

redis.on("reconnecting", () => {
   console.log("Reconnecting...");
});

redis.on("end", () => {
   console.log("Ended");
});
*/