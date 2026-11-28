import express, { Router } from "express";
import "dotenv/config"
import  { env } from "./config/env.js";
import appRoutes from "./routes/index.js"

const router = Router()
const app = express();

router.use("/",appRoutes )


app.listen(env.PORT,()=>{
    console.log(`Server running on port: http://localhost:${env.PORT}`)
});