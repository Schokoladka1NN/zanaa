import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import beurteilungRoutes from "./routes/beurteilungRoutes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/beurteilung", beurteilungRoutes);

app.listen(PORT, () =>
  console.log(`Backend läuft auf http://localhost:${PORT}`)
);
