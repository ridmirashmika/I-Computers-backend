import express from "express"
import mongoose from "mongoose"
import userRouter from "./router/userRouter.js"
import productRouter from "./router/productRouter.js"
import jwt from "jsonwebtoken"
import authorizeUser from "./lib/jwtMiddleware.js"

const mongoURI = "mongodb+srv://admin:1234@cluster0.lwd58kr.mongodb.net/?appName=Cluster0"

mongoose.connect(mongoURI).then(
    ()=>{
        console.log("Mongodb connected successfully")
    }
    ).catch(
        ()=>{
            console.log("Error connecting to mongodb");
        }
    )
      
const app = express()
app.use(express.json())

app.use(authorizeUser)

app.use("/users",userRouter)
app.use("/products",productRouter)

    
app.listen(3000,
    ()=>{
        console.log("server started")
    }
)

//admin
/* "email" : "ridmi25@gmail.com",
    "password" : "abcgt"*/

/* eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InJpZG1pMjVAZ21haWwuY29tIiwiZmlyc3ROYW1lIjoicmlkbWkiLCJsYXN0TmFtZSI6InJhc2htaWthIiwicm9sZSI6ImFkbWluIiwiaW1hZ2UiOiIvaW1hZ2VzL2RlZmF1bHQtcHJvZmlsZS5wbmciLCJpc1Bhc3N3b3JkVmFsaWQiOmZhbHNlLCJpYXQiOjE3NzExOTk0NTZ9._Hss7hxIr81RehvGbPEsGQwV3nOQeTp40SA30spMkCk*/
/*eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InJpZG1pMjVAZ21haWwuY29tIiwiZmlyc3ROYW1lIjoicmlkbWkiLCJsYXN0TmFtZSI6InJhc2htaWthIiwicm9sZSI6ImN1c3RvbWVyIiwiaW1hZ2UiOiIvaW1hZ2VzL2RlZmF1bHQtcHJvZmlsZS5wbmciLCJpc1Bhc3N3b3JkVmFsaWQiOmZhbHNlLCJpYXQiOjE3NzExOTg2MTJ9.6Z_7JV5Ml6QJyuRKPhDcNK5ZKibaPfVxNAX_ccCPJ_Y*/ 