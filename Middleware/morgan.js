import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "node:path";
import responseTime from "response-time";
dotenv.config({path:path.resolve(process.cwd(),'../.env')});

const app=express();
const PORT=process.env.PORT;

// app.use(morgan(':method :url :status :res[content-length] - :response-time ms'));

// app.use(morgan('combined'));

app.use(responseTime());

app.use(morgan((tokens,req,res)=>
{
    return[
         tokens.method(req,res),
         tokens.url(req, res),
         tokens.status(req, res),
         tokens.res(req, res, 'content-length'),
         tokens['response-time'](req,res),'ms'
    ];

}));

app.get('/getdata',(_req,res)=>
{
    res.send("morgan-middleware");
})

app.get('/getuser',(_req,res)=>
{
    res.send("morgan-format custom format middleware");
});

app.get('/getproduct',(_req,res)=>
{
    res.send("morgan-format buildin middleware");
});


app.listen(PORT,()=>
{
    console.log("Server is Running on PORT number ",PORT);
})
