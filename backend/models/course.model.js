import mongoose from "mongoose"



const courseSchema = new mongoose.Schema(
    {
      title:{
        type:String,
        required:[true, "course title is must"],
        unique:true
      },
      description:{
      type:String
      }
      ,
      price:{
        type:Number,
        required:[true, "Please enter the Price"]
      },
      thumbnail:{
        type:String
      }

    }
    ,{timestamps:true}

)


export const Course = mongoose.model("Course", courseSchema)