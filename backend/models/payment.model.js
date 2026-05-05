import mongoose from "mongoose";


const paymentSchema = new mongoose.Schema(
    {
        courseId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Course"
        },
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        amount:{
            type:Number,
            required:[true, "Amount needed"]
        },
        status:{
            type:String,
            enum:["pending" , "fullfiled" , "rejected"],
            default:"pending"
        },
        currency: {
      type: String,
      default: "INR"
    },

    razorpayOrderId: {
      type: String
    },

    razorpayPaymentId: {
      type: String
    },

    razorpaySignature: {
      type: String
    },
        paidAt:{
            type:Date,
            default:Date.now
        }
    },{timestamps:true}
)

export const Payment = mongoose.model("Payment", paymentSchema);