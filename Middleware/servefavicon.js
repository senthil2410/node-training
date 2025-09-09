import express from "express";
import path from "path"
import favicon from "serve-favicon";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const app=express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(favicon(path.join(__dirname,'image','favicon.ico')));

app.get('/',(req,res)=>
{
    res.send("favicon");
})

app.listen(4000,()=>
{
  console.log("The srver is running on PORT 4000");
})