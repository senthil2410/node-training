import jwt from "jsonwebtoken";
import path from "path";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const SECRET_KEY=process.env.SECRET_KEY;
const authenticate=(req,res,next)=>
{
    
     const authHeader = req.headers['authorization'];
    console.log(authHeader);
    if(!authHeader)
    {
        return res.status(401).json({ message: 'No token provided' });
    }
    const token=req.cookies.jwt;
    //const token = authHeader.split(' ')[1];
    try{
        const decoded=jwt.verify(token,SECRET_KEY);
        req.user=decoded;
        next();
    }
    catch(err)
    {
        console.error("Invalid or Expired Token ", err);

        return res.status(401).json({ message: 'Invalid Token' });

    }

}

export default authenticate;