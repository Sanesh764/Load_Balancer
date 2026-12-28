import express from 'express';
import dotenv from "dotenv";
import {dbConnection} from "./config.js";
import { balancer } from './Algorithm/ipHashAlgorihtm.js';
dotenv.config();
const app=express();
app.set("trust proxy",true);

const port=process.env.PORT;
dbConnection();
app.get("/",(req,res)=>{
    const clientIp=req.ip;
    const lease=balancer.acquire(clientIp);
    console.log("Real clinet IP :",clientIp);
    lease.release();
    res.send(`Routed to server ${lease.server.id}`);
    
});
app.listen(port,()=>{
    console.log("server is working");
    
})
