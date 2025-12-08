import { verifyToken } from "../utils/jwt.js";

export function protectRoute(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "No autenticado" });
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).json({ message: "Token inválido o expirado" });
  }
}
