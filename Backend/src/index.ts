import express, { Router } from "express";
import "dotenv/config"
import  { env } from "./config/env.js";
import {healthRouter} from "./routes/health.routes.js";
import { connectMongo } from "./config/mongo.js";
import { connectmongo } from "./config/easymongo.js";
const app = express()


app.use("/api/health",healthRouter)

app.listen(env.PORT,()=>{
    console.log(`Server running on port: http://localhost:${env.PORT} (${env.NODE_ENVS})`)
});

//connectMongo().catch((err:Error) =>console.error("Mongodb not connected",err.message) )
connectmongo()