
import "dotenv/config"
import connectDB from "./DB/connectionDB.js";
import { app } from "./app.js";





connectDB()
.then(()=>{
    app.listen(4000, ()=>{
        console.log("App is Running on Port 4000")
    })
})
.catch((error)=>{
    console.log("Eroor Occurred while starting the app.")
})