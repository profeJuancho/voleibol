import { Router } from "express";
import { obtenerDatos, crearDato } from "../controllers/ejemplo.controller.js";

const router = Router();

router.get("/", obtenerDatos);
router.post("/", crearDato);

export default router;
