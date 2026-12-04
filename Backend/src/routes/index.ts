import { Router } from "express";
import healthRoutes from "./health.routes.js"
import loginRoutes from "./login.js"
import registerRoutes from "./register.js"

const router = Router()

router.use("/",healthRoutes)
router.use("/login",loginRoutes)
router.use("/register",registerRoutes)

export default router;