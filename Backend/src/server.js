import express from 'express';
import authRoutes from './routes/authRouters.js';
import { dbConnect } from './config/db.js';

const app = express();

dbConnect();

app.use("/auth", authRoutes);

app.listen(5001, () => {
  console.log('Server chay tren cong 5001');
});
