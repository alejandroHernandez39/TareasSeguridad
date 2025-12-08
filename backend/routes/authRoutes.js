import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { createToken, verifyToken } from "../utils/jwt.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  await User.create({ email, password: hashed });

  res.json({ message: "Usuario registrado" });
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }

  const token = createToken(user);


  res.cookie("token", token, {
    httpOnly: true,   
    secure: false,     
    sameSite: "strict",
    maxAge: 1000 * 60 * 60 // 1 hora
  });

  res.json({ message: "Autenticado" });
});

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Sesión cerrada" });
});

export default router;
