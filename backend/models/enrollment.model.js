import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
 {
      user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
      },
     course:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"Course"
     },
      paymentStatus:{
        type:String,
        enum:["paid", "pending", "failed"],
        default:"pending"
      },
      enrolledAt: {
      type: Date,
      default: Date.now
     }

    
    },{timestamps:true}
 )





 export const Enrollment = mongoose.model("Enrollment", enrollmentSchema)