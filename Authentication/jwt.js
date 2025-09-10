import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";
dotenv.config({path:path.resolve(process.cwd(),"../.env")});

const app=express();

const PORT=process.env.PORT;
const SECRET_KEY=process.env.SECRET_KEY;

app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.post("/login",(req,res)=>
{
   const{name,password}=req.body;

   if(!name||!password)
   {
     return res.status(400).json({error:"Invalid Credientails"});
   }
   if(name==="senthil"&& password==="978823")
   {
       const token=jwt.sign({name},SECRET_KEY,{expiresIn:"1h"});
       res.json({token});
   }
   else{
   return res.status(403).json({error:"Forbidden"});
   }
})

app.use((req,res,next)=>
{
      const authHeader = req.headers['authorization'];
  
    if (!authHeader || !authHeader.startsWith('Bearer ')) 
    {
        return res.status(401).json({ error: "Unauthorized user" });
    }

    const token = authHeader?.split(" ")[1];

    try
    {
        const decoded=jwt.verify(token,SECRET_KEY);
        req.user=decoded;
        next();
    }
    catch (err)
    {
       return res.status(401).send("Unauthorized");
    }
});

app.get("/protected/dashboard",(req,res)=>
{
    const user=req.user;
    res.status(200).json({message:"Dashboard page",user});
})

app.listen(PORT,()=>
{
    console.log("Server is running on PORT number",PORT);
})
    