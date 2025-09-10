import express from "express";
import dotenv from "dotenv";
import path from "path";
import hotelroutes from "./hotelroutes.js";
dotenv.config({path:path.resolve(process.cwd(),"../.env")});

const app=express();
app.use(express.urlencoded({extended:true}));
app.use(express.json());
const product=express();
const PORT=process.env.PORT;

product.get("/",(_req,res)=>
{
    console.log(app.mountpath);
    res.send("Product app");
});

app.use("/admin",product);
app.use("/hotel",hotelroutes);

app.all("/hotel*",hotelroutes);


app.listen(PORT,()=>
{
    console.log("THe server is running on PORT",PORT);
});
