import mongoose from "mongoose";
import { env } from "./env.js";

mongoose.connection.on("connected",()=>console.log("Mongodb connected."))
mongoose.connection.on("disconnected",()=>console.warn("Mongodb not connected"))
// mongoose.connection.on("error",(err:Error)=>console.error(err))

export const connectMongo = async(): Promise<void> => {
    await mongoose.connect(env.MONGODB_URL,{
        serverSelectionTimeoutMS: 3000
    })
}

export const closeMongo=async():Promise<void> =>{
    await mongoose.disconnect()

}