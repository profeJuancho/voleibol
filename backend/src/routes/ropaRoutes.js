import express from "express";
import { obtenerRopa, registrarRopa } from "../controllers/ropaController.js";

const router = express.Router();

router.get("/", obtenerRopa);
router.post("/", registrarRopa);

export default router;
