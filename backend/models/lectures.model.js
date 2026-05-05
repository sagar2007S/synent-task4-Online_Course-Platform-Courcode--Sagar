import mongoose from "mongoose";



const lectureSchema = new mongoose.Schema(
    {
        title:{
           type:String,
           required:[true, "Lecture Title is Needed"]
           },
           description : {
            type:String
           },
           duration:{
            type:Number
           },
           videoUrl:{
            type:String,
            required:[true, "Video Url Required"]
           },
           pdfNotes:{
            type:String,
         
           },
           course:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Course"
           },
           section:{
             type:mongoose.Schema.Types.ObjectId,
             ref:"Section"
           }
    },
    {timestamps:true}
)

export const Lecture = mongoose.model("Lecture", lectureSchema);