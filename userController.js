import User from "../models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export function createUser(req,res){

    const hashedPassword = bcrypt.hashSync(req.body.password,10)

    const user = new User(
        {
            email : req.body.email,
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            password : hashedPassword
            
        }
    )

    user.save().then(
        ()=>{
            res.json({
                message : "user created successfully"
            })
        }
    ).catch(
        (error)=>{
            res.json({message : "user creation failed",error : error})
        }
    )
}

export function loginUser(req,res){
    User.findOne({
        email:req.body.email
    }).then((user)=>{
        if(user == null){
            res.json({
                message : "user with given email not found"
            })
        }else
        {
            const isPasswordValid = bcrypt.compareSync(req.body.password,user.password)
            if(isPasswordValid)
            {

                const token = jwt.sign({
                    email:user.email,
                    firstName:user.firstName,
                    lastName:user.lastName,
                    role:user.role,
                    image:user.image,
                    isPasswordValid:user.isEmailVerified
                },"i-computers-54!");

                console.log(token)

                
                res.json({
                    message:"login successfull",
                    token : token
                })
            }else
            {
                res.status(403).json(
                    {
                        message : "Invalid password"
                    }
                )
            }
        }
    }).catch(
        ()=> {
            res.status(500).res.json(
            {
                message : "Internal server error"
            }
        )
        }
        
    )
}

export function isAdmin(req){
    if(req.user == null)
    {
        return false
    }

    if(req.user.role == "admin")
    {
        return true
    }else{
        return false
    }
}


