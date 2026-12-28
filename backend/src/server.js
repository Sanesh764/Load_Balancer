import express from 'express';
import dotenv from "dotenv";
import {dbConnection} from "./config.js";
dotenv.config();
const app=express();

const port=process.env.PORT;
dbConnection();
app.listen(port,()=>{
    console.log("server is working");
    
})
