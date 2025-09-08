import express from "express";
import dotenv from "dotenv";
import product from "./RouterModule/routes/productroutes.js"
import user from "./RouterModule/routes/userroutes.js"
import bodyParser from "body-parser";
import CORS from "cors";

dotenv.config();

const PORT=process.env.PORT;
const app=express();


//app.use(express.static('Public'));
app.use('/static',express.static('Public'));

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.json());
app.use(CORS());


app.use("/users",user);
app.use('/product',product);

app.listen(PORT,()=>
{
    console.log("Server is running on PORT :",PORT);
})