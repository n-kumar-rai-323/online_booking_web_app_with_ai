import express from "express";
import "dotenv/config"
import { env } from "./config/env.js";
const {PORT,CLIENT_URL,NODE_ENV} = env
const app = express();


app.get("/api/cookie/set",(req,res)=>{
    res.cookie("theme","dark",{httpOnly: true,maxAge: 60*60*100})
    res.json({
        'message': "cookie set",
        'status': 200,
        'cp':"success"
    })
})
app.listen(PORT,()=>{
    console.log(`Server running on port: http://localhost:${PORT}`)
});