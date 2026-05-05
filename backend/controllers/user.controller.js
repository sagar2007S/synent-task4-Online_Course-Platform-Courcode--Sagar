import ApiResponse from "../utilities/ApiResponse.js";
import ApiError from "../utilities/ApiError.js";
import asyncHandler from "../utilities/asyncHandler.js";
import { User } from "../models/user.model.js";
import { transporter } from "../services/email.service.js";
import crypto from "crypto";
//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-

//Special method for generating Accesstoken and Refresh Token

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(
        "User does not exist on the time of generating the accessand refreshtoken",
      );
    }
    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Error Occurred while generating the Access and Refresh Token",
    );
  }
};

//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-//-

//---------------------------------------Signup Controller--------------------------------------------------------------------
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    throw new ApiError(400, "All Feilds are Required ");
  }

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new ApiError(409, "User Already Existed =");
  }

  const newUser = await User.create({
    name,
    email,
    password,
  });

  const newCreatedUser = await User.findById(newUser._id).select(
    "-password -refreshToken",
  );

  
  try {
    await transporter.sendMail({
    from:`CourCode <${process.env.SMTP_USER}>`,
    to:email,
    subject:"Welcome to CourCode",
    html:`<body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f7fa;">

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="padding:40px 0;">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0" border="0" 
          style="background:#ffffff; border-radius:10px; padding:40px; box-shadow:0 4px 10px rgba(0,0,0,0.05);">

          <tr>
            <td align="center">
              <h1 style="color:#111827; margin-bottom:20px;">
                Welcome to CourCode 🚀
              </h1>
            </td>
          </tr>

          <tr>
            <td style="color:#374151; font-size:16px; line-height:1.8;">

              <p>Hello <strong>${newCreatedUser.name}</strong>,</p>

              <p>
                Your account has been successfully created and we’re excited to have you as part of the CourCode community!
              </p>

              <p>
                Coding is more than just writing lines of code — it’s about building ideas, solving problems, and creating the future.
              </p>

              <p>
                Every expert developer started as a beginner, and today is your first step toward something amazing.
              </p>

              <p>
                Keep learning, keep building, and never stop growing.
              </p>

              <p>
                Welcome aboard!<br>
                <strong>Team CourCode</strong>
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>`
 })
    
  } catch (error) {
    console.log(error);
    throw new ApiError(400, error.message)
  }
 

  return res
    .status(201)
    .json(new ApiResponse(201, newCreatedUser, "User Created Succesfully"));
});


//---------------------------------------Login Controller--------------------------------------------------------------------
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new ApiError(400, "Email and Password both Required");
  }
  const userExists = await User.findOne({ email });

  if (!userExists) {
    throw new ApiError(404, "User Does not exist");
  }
  const isPasswordCorrect = await userExists.isPasswordCorrect(password);
  if (!isPasswordCorrect) {
    throw new ApiError(401, "Email or Password is not correct");
  }

  // console.log(userExists._id)
  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    userExists._id,
  );

  //setting secure data undefined to not to send it at the frontend

  userExists.password = undefined;
  userExists.refreshToken = undefined;

  const loggedInUser = userExists;

  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  };

  
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, loggedInUser, "Logged in Succesfully"));
});







//---------------------------------------Forgot Password Controller--------------------------------------------------------------------
const forgotPassword = asyncHandler(async (req, res) => {
   const {email} = req.body;
   const user = await User.findOne({email})
   if(!user){
    throw new ApiError(404, "User not Found")
   }
   const resetToken = crypto.randomBytes(32).toString("hex");
   const hashedToken = crypto
  .createHash("sha256")
  .update(resetToken)
  .digest("hex");


user.forgotPasswordToken = hashedToken;
user.forgotPasswordExpiry = Date.now() + 15 * 60 * 1000;
await user.save({ validateBeforeSave: false });

await transporter.sendMail({
  from:`CourCode <${process.env.SMTP_USER}>`,
    to:email,
    subject:"Reset Your Password",
    html:`<body style="margin: 0; padding: 0; background-color: #f4f7fa; font-family: Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f7fa; padding: 30px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td align="center" style="background-color: #111827; padding: 30px;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px;">CourCode</h1>
              <p style="margin: 8px 0 0; color: #d1d5db; font-size: 14px;">
                Learn. Build. Grow.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 40px 35px; color: #374151;">
              <h2 style="margin-top: 0; font-size: 24px; color: #111827;">
                Reset Your Password
              </h2>

              <p style="font-size: 16px; line-height: 1.7; margin-bottom: 20px;">
                Hello,
              </p>

              <p style="font-size: 16px; line-height: 1.7; margin-bottom: 20px;">
                We received a request to reset your password for your <strong>CourCode</strong> account.
                Please click on the link below to set a new password:
              </p>

              <p style="font-size: 16px; line-height: 1.8; word-break: break-word; margin-bottom: 25px;">
                <a
                  href="http://localhost:4000/api/v1/user/reset-password/${resetToken}"
                  target="_blank"
                  style="color: #2563eb; text-decoration: none; font-weight: bold;"
                >
                  Click Here to reset your password
                </a>
              </p>

              <p style="font-size: 15px; line-height: 1.7; margin-bottom: 20px;">
                This password reset link will expire in <strong>15 minutes</strong> for security reasons.
              </p>

              <p style="font-size: 15px; line-height: 1.7; margin-bottom: 20px;">
                If you did not request a password reset, you can safely ignore this email.
                Your account will remain secure.
              </p>

              <p style="font-size: 15px; line-height: 1.7; margin-top: 30px;">
                Regards,<br />
                <strong>Team CourCode</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background-color: #f9fafb; padding: 20px; font-size: 13px; color: #6b7280;">
              © 2026 CourCode. All rights reserved.<br />
              This is an automated email, please do not reply.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>`
})

res.status(200).json(new ApiResponse(200, {}, "The Link to Reset the Password has been sent to the registered email address "))

})



//---------------------------------------Reset Password Controller--------------------------------------------------------------------

const resetPassword = asyncHandler(async(req, res) => {
  const token = req.params.token;
  const {newPassword, confirmPassword}=req.body;

  if(!token){
    throw new ApiError(400, "Token is Invalid")
  }

   if (!newPassword || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
  }

  if (newPassword !== confirmPassword) {
    throw new ApiError(400, "Passwords do not match");
  }
  const incomingToken = crypto
  .createHash("sha256")
  .update(token)
  .digest("hex");

  const user = await User.findOne({
  forgotPasswordToken: incomingToken,
  forgotPasswordExpiry: { $gt: Date.now() }
});

if(!user){
  throw new ApiError(400, "Token Must be expired")
}

user.password = newPassword;
user.forgotPasswordToken = undefined;
user.forgotPasswordExpiry = undefined;

await user.save();

res.status(200).json(new ApiResponse(200, {}, "Password Upadted Successfully "))
})



const refreshAccessToken=asyncHandler(async(req, res)=>{
  try {
   const incommingRefreshToken= req.cookies?.refreshToken || req.body?.refreshToken
 
   if(!incommingRefreshToken){
    throw new ApiError(404, "Invalid Request")
   }
   const decodedToken=jwt.verify(incommingRefreshToken,  process.env.REFRESH_TOKEN_SECRET);
   
   const user = await User.findById(decodedToken?._id);
   
   if(!user){
    throw new ApiError(401, "Invalid Refresh Token");
   }
 
   if(incommingRefreshToken !== user?.refreshToken){
    throw new ApiError(401, "Invalid Referesh Token")
 }
 
 const options={
    httpOnly:true,
    secure:true,
    sameSite: "none"
 }
 
  const{accessToken,refreshToken}= await generateAccessAndRefreshToken(user._id)
                                        
 
   return res
   .status(200)
   .cookie("accessToken",  accessToken, options)
   .cookie("refreshToken", refreshToken, options).json(
   new ApiResponse(
    200, 
    {  
       user,
       accessToken,
      
    },
    "Access Token ReGenerated Successfully"
   )
   )
  } catch (error) {
    throw new ApiError(404, error?.message || "Error Occurred while refreshing the Access Token")
  }
}

)


const logout = asyncHandler(async(req, res) =>{
    await User.findByIdAndUpdate(
   req.user._id,
   {
   $set:{
      refreshToken: undefined
   }
   },{
      new:true
   }
)
const options={
   httpOnly:true,
   secure:true,
   sameSite: "none"
}

return res
.status(200)
.clearCookie("accessToken", options)
.clearCookie("refreshToken", options)
.json(new ApiResponse(200, {} ,"User LoggedOut Succesfully!"))
})



export { registerUser, loginUser, forgotPassword , resetPassword, logout, refreshAccessToken };
