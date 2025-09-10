import express from 'express';
import Cookies from 'cookies';

const app = express();

const keys=['palnai'];

app.use((req,res,next)=>
{
    req.cookies=new Cookies(req,res,{keys:keys});
    next();
})

app.get("/",(req,res)=>
{
    const lastvist=req.cookies.get('LastVisit',{signed:true});
    
      req.cookies.set('LastVisit',new Date(),{signed:true});
    if(!lastvist)
    {
        res.send("First time user");
    }
    else
    {
        res.send("Existing User");
    }
})

app.listen(8000,()=>
{
    console.log('server is running on port 8000');
})