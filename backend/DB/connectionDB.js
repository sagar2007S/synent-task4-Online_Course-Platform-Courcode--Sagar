import mongoose from "mongoose";
import "dotenv/config"
import { DB_Name } from "../constant.js";



const connectDB =  async () => {
    try {
         const connectionInstance = await mongoose.connect(`${process.env.MONGOURI}/${DB_Name}`);
         console.log(`DB Connected Successfully`)
        
    } catch (error) {
        console.log(`Error Occurred While Connecting the Data base, DB Error 👉 ${error}`)
        process.exit(1);
    }
    
}


export default connectDB;
