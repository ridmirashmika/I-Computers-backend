import jwt from "jsonwebtoken"
export default function authorizeUser(req,res,next){
        // check wherther is token gaved or  not
        const header = req.header("Authorization")

        //to remove the bearer part --> whwn sending token it send the token with bearer part with a space to avoid that used this 
        if(header != null)
        {

            const token = header.replace("Bearer ","")
            

            jwt.verify(token,"i-computers-54!",
                (err,decoded)=>{

                    if(decoded== null){
                        res.status(401).json({
                            message:"Invalid token please login again"
                        })
                    }else{
                        //put users details -->take request and put user's details 
                        req.user=decoded
                        next()
                    }
                    

               })
        }else{
            next()
        }
       

        
    }