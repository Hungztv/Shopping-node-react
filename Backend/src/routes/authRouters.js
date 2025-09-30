import express from 'express';
import { GetallUser,CreateUser,UpdateUser,DeleteUser } from '../controllers/authControllers.js';
const router = express.Router();

router.get("/", GetallUser);
router.post("/", CreateUser);
router.put("/", UpdateUser);
router.delete("/", DeleteUser);

export default router;