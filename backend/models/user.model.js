import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "UserName Required"],
      lowercase: true,
      index: true, //this is for optimal search
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email Required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password Required"],
    },
   forgotPasswordToken: {
    type:String
   },
   forgotPasswordExpiry: {
       type:Date,
   },

    role: {
      type: String,
      default: "user",
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true },
);

const SaltRound = 10;



userSchema.pre("save", async function () {
  if (!this.isModified("password")) return ;

  this.password = await bcrypt.hash(this.password, SaltRound);
  
});

userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function () {
  return jwt.sign({
    _id: this._id,
    email: this.email,
    name: this.name,
  },
  
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn:process.env.ACCESS_TOKEN_EXPIRY
    }
  
);
};


// console.log( process.env.ACCESS_TOKEN_SECRET)

userSchema.methods.generateRefreshToken= function (){
     return jwt.sign(
      {
        _id:this._id
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn:process.env.REFRESH_TOKEN_EXPIRY
      }
     )
}

export const User = mongoose.model("User", userSchema);