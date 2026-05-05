import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

export const app = express();

app.use(cookieParser());
app.use(
  express.json({
    limit: "20kb",
  }),
);
app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
  }),
);
app.use(express.static("public"));
app.use(express.urlencoded({
    extended:true,
      limit: "20kb"
}))




//users routes
import userRouter from "./routes/user.routes.js"
app.use('/api/v1/user', userRouter);


//courses routes
import courseRouter from "./routes/course.routes.js"
app.use('/api/v1/course', courseRouter)


//enrollments routes 
import enrollmentRouter from "./routes/enrollemnt.routes.js"
app.use('/api/v1/enrollment', enrollmentRouter)


// payment routes
import paymentRouter from "./routes/payment.routes.js"
app.use('/api/v1/payment', paymentRouter)

//section routes
import sectionRouter from './routes/section.routes.js'
app.use('/api/v1/sections', sectionRouter)


//lecture routes
import lectureRouter from "./routes/lecture.routes.js"
app.use('/api/v1/lectures', lectureRouter)

//learning routes 
import learningRouter from "./routes/learning.routes.js"
app.use('/api/v1/learning', learningRouter)