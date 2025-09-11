import express from "express";
import morgan from "morgan";
import { fileURLToPath } from "url";
import { dirname } from "path";
import path from "path";
import userRoutes from"./routes/userRoutes.js";
import dotenv from "dotenv";

const app=express();

const __filename=fileURLToPath(import.meta.url);
const __dirname=dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT=process.env.PORT;

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/users",userRoutes);


app.use((err,req,res,next)=>
{
    res.status(500).json({message:err.message});
});

app.listen(PORT,()=>
{
    console.log("Server is running on PORT :",PORT);
})
