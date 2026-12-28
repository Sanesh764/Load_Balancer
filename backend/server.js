import express from 'express';
import dotenv from "dotenv";
import {dbConnection} from "./src/config/config.js";
import mongoose from 'mongoose';

dotenv.config();
const app=express();

app.set("trust proxy",true);//// Nginx se aane wali real client IP ko trust karne ke liye


const port=process.env.PORT;
dbConnection();
// app.get("/",(req,res)=>{
//     const clientIp=req.ip;
//     const lease=balancer.acquire(clientIp);
//     console.log("Real clinet IP :",clientIp);
//     lease.release();
//     res.send(`Routed to server ${lease.server.id}`);
    
// });

app.get("/api/info",(req,res)=>{
    res.json({
        message:"hello sanesh from Backend!",
        handledByPort:port,
        clientIp:req.ip,
        time:new Date().toLocaleDateString(),
    });
})

app.get("/api/health",(req,res)=>{
    const isDbConnected=mongoose.connection.readyState===1;
    if(!isDbConnected){
        return res.status(503).json({
            status:"unhealthy",port
        })
    }
});

app.listen(port,()=>{
    console.log(`Backend running on port ${port}`);
    
})
