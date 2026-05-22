import Redis from 'ioredis';
import express from 'express';

const app = express();
app.use(express.json());
const redis = new Redis(process.env.REDIS_URL ||"redis://localhost:6379");

// ======================
// JSON STORAGE
// ======================

app.post("/user/:id/json", async(req, res)=>{
    await redis.set(`user:${req.params.id}`, JSON.stringify(req.body));
    res.send("User profile saved as JSON");
})

app.get("/user/:id/json", async(req, res)=>{
    const userProfile = await redis.get(`user:${req.params.id}`);
    if(userProfile){
        res.json(JSON.parse(userProfile));
        res.json({user : JSON.parse(userProfile)});
    } else {
        res.status(404).send("User profile not found");
    }
})

// ======================
// HASH STORAGE
// ======================

app.post("/user/:id/hash", async(req, res)=>{
    await redis.hset(`user:${req.params.id}:hash`, req.body);
    res.json({saveAs: "hash"});
});

// HGETALL

app.get("/user/:id/hash", async(req, res)=>{
    const userProfile = await redis.hgetall(`user:${req.params.id}:hash`);
    if(Object.keys(userProfile).length > 0){
        res.json(userProfile);
    } else {
        res.status(404).send("User profile not found");
    }
})

// ======================
// HGET (single field)
// ======================

app.get("/user/:id/hash/:field", async (req, res) => {
  const { id, field } = req.params;

  const value = await redis.hget(
    `user:${id}:hash`,
    field
  );

  if (value !== null) {
    res.json({
      field,
      value
    });
  } else {
    res.status(404).send("Field not found");
  }
});

// ======================
// HEXISTS
// ======================

app.get("/user/:id/hash/:field/exists", async (req, res) => {
  const { id, field } = req.params;

  const exists = await redis.hexists(
    `user:${id}:hash`,
    field
  );

  res.json({
    field,
    exists: exists === 1
  });
});

// ======================
// HDEL
// ======================

app.delete("/user/:id/hash/:field", async (req, res) => {
  const { id, field } = req.params;

  const deleted = await redis.hdel(
    `user:${id}:hash`,
    field
  );

  if (deleted === 1) {
    res.json({
      message: "Field deleted successfully"
    });
  } else {
    res.status(404).send("Field not found");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})