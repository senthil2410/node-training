import express from "express";
import cookieParser from "cookie-parser";

const app=express();

app.use(cookieParser());

app.get("/cookie",(req,res)=>
{
  console.log('Cookies',req.cookies);
  console.log('Signed cookies',req.signedCookies);

})

app.listen(4000,()=>
{
    console.log("Server is running on PORT number 4000");
})