import mongoose from "mongoose";

export const connectmongo = () =>mongoose.connect("mongodb://localhost:27017/Nightclass",{
    serverSelectionTimeoutMS: 3000
}).then(()=>{
    console.log("MongoDB connected")
})
.catch((err) => {
    console.error("Mongodb connection failed",err.message)
    process.exit(1)
})