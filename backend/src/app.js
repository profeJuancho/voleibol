import express from "express";
import cors from "cors";
import ropaRoutes from "./routes/ropaRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ropa", ropaRoutes);

export default app;
