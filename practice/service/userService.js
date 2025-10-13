import jwt from "jsonwebtoken";
import path from "path";
import dotenv from "dotenv";
dotenv.config({path:path.resolve(process.cwd(),".env")})

const SECRET_KEY=process.env.SECRET_KEY;

export const login=({email,password,role})=>
{
      try
      {
        if(!email||!password||!role)
        {
            throw new Error("Invalid Credientails")
        }
        if(email==="senthil@gmail.com"&&password==="Senthil1@")
        {
            const token=jwt.sign({email:email,role:role},SECRET_KEY,{expiresIn:"1h"});

            return {email,token}
        }
     }
     catch(err)
     {
        console.error("Login error:", err.message);
        throw new Error(err.message);      
     }
}

export const getUserDashboard=(req)=>
{
    const result=req.user;

    return {result};
}