import express from "express";
import errorHandler from "errorhandler";
const app=express();
import dotenv from "dotenv";
import path from "node:path";

dotenv.config({ path: path.resolve(process.cwd(), '../.env') });



console.log("PORT:", process.env.PORT);
console.log("NODE_ENV:", process.env.NODE_ENV);

app.get("/user",(_req,res)=>
{
    res.send("User endpoint without error");
});

app.get("/error",(_req,res,next)=>
{
    const err=new Error("Something went wrong");
    err.status=500;
    next(err);
});

if(process.env.NODE_ENV==="development")
{
    app.use(errorHandler());
}
else
{
 app.use((err,_req,res,next)=>
 {
    console.log(err);
    res.status(err.status||500).send('Internal server error');

 })
}

app.listen(5000,()=>
{
    console.log(`Sever is running on port 5000 and mode is ${process.env.NODE_ENV} `);
})


