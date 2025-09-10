import express from"express";
import dotenv from "dotenv";
import path from "path";

dotenv.config({path:path.resolve(process.cwd(),'../.env')});

const app=express();

const PORT=process.env.PORT;

app.use('/protected/dashboard',(req,res,next)=>
{
    const authHeader=req.headers['authorization'];

    if(!authHeader||!authHeader.startsWith('Basic'))
    {
        res.setHeader('WWW-Authenticate', 'Basic realm="Access to dashboard"');
        return res.status(401).send("Authentication required");
    }

    const base64Credientails=authHeader.split(' ')[1];
    const credentials=Buffer.from(base64Credientails,'base64').toString('ascii');
    const [Username,Password]=credentials.split(":");

    if(Username==="senthil" && Password==="senthil@8788")
    {
         next();
    }
    else
    {
        return res.status(403).json({message:"Forbidden"});
    }
});

app.get('/protected/dashboard',(_req,res)=>
{
    res.status(200).send("Dashbaord page");
});

app.listen(PORT,()=>
{
   console.log("server is running on port :",PORT);
})