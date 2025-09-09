import express from "express";
import vhost from "vhost";

const app=express();

const shopApp=express();

shopApp.get("/",(_req,res)=>
{
    res.send("shopApp");
})

const hotelApp=express();

hotelApp.get("/",(_req,res)=>
{
    res.send("hotelApp");
})

app.use(vhost('www.amazon.in/',shopApp));
app.use(vhost('www.makemytrip.com',hotelApp));

app.listen(5000,()=>
{
    console.log("Server is running on port 5000");
})

