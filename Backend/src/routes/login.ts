import { gethealth } from "../controllers/health.controller.js";
import { Router } from "express";

const router = Router();

router.get("/login",gethealth)

export default router;