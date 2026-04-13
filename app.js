import express from "express";
import medicoRouter from "./src/routes/medico.router.js";
const app = express();
app.use(express.json());
app.use("/medicos", medicoRouter);

export default app;