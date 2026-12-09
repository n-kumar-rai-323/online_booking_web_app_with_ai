import { gethealth, checkDb } from "../controllers/health.controller.js"
import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/", gethealth);
healthRouter.get("/db", checkDb);






// export class HealthRoutes{
//     public readonly router = Router()

//     constructor(private readonly controller:HealthController){
//         this.router.get("/",this.controller.check)
//     }
// } 