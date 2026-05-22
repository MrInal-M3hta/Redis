import Redis from 'ioredis';
import express from 'express';

const app = express();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.use(express.json());

function otpKey(phone) {
  return `otp:${phone}`;
}

app.post('/request-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ error: 'Phone number is required' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redis.setex(otpKey(phone), 45, otp); // OTP valid for 45 seconds
  /*
    redis.setex(key, seconds, value);
    - key: The key under which the value will be stored (in this case, the phone number prefixed with "otp:"). eg: "otp:+1234567890"
    - seconds: The time-to-live (TTL) for the key in seconds (45 seconds in this case).
    - value: The value to be stored (the generated OTP).
  */

  console.log(`OTP for ${phone}: ${otp}`); // In production, send this via SMS

  res.json({ message: 'OTP sent' });
});

app.post('/verify-otp', async (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ error: 'Phone number and OTP are required' });
  }

  const storedOtp = await redis.get(otpKey(phone));
  if (!storedOtp) {
    return res.status(400).json({ error: 'OTP has expired or is invalid' });
  }
  if (storedOtp === otp) {
    await redis.del(otpKey(phone)); // Invalidate OTP after successful verification
    res.json({ message: 'OTP verified successfully' });
  } else {
    res.status(400).json({ error: 'Invalid OTP' });
  }
});

app.get("/otp/:phone/ttl" , async (req, res)=>{
//   const ttl = await redis.ttl(otpKey(req.params.phone));
  const { phone } = req.params;
  const ttl = await redis.ttl(otpKey(phone));
  if (ttl === -2) {
    return res.status(404).json({ error: 'OTP not found' });
  }
  res.json({ ttl });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});