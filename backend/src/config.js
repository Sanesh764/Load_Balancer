import mongoose from "mongoose";

export const  dbConnection=async () =>{
    const db_url=process.env.MONGO_URL;
    if(!db_url){
        throw new console.error("please add mongose url");
        
    }
    try{
        let conn=await mongoose.connect(db_url);
        console.log("databse connection successfully",conn.connection.config);
        
    }catch(error){
        console.log("database connection failed",error);
        
    }
}