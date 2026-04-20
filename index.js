import express from "express";
import medicoRoutes from "./src/routes/medicoRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─── Rutas de dominio ─────────────────────────────────────────────────────────
app.use("/medicos", medicoRoutes);

// ─── 404 catch-all ───────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`Sweet Medical API corriendo en http://localhost:${PORT}`);
});

export default app;