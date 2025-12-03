import { Router } from "express";
import { loadUsers } from "../services/userService.js";

const router = Router();

router.post("/login", (req, res) => {
  const { nickname, password } = req.body;

  const users = loadUsers();

  const user = users.find(
    u => u.nickname === nickname && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Ungültiger Login" });
  }

  res.json(user);
});

export default router;
