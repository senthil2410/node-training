import express from"express";
import cors from "cors";

const app=express();
//app.use(cors());

app.use(cors({
  origin: 'http://localhost:3000' 
}));

const corsOptions = {
  origin: 'http://localhost:4000',
  optionsSuccessStatus: 200 
};



app.get("/user",cors(),(req,res)=>
{
    res.json({message:"Cors is enabled for this user route only"});
});

app.get("/products",cors(corsOptions),(_req,res)=>
{
     res.json({message:"Cors is enabled for this product route only"});
})





