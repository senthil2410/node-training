
import express from "express";
import fs from "fs"

const app=express();

const PORT=4000;

const logerrors=(err,req,res,next)=>
{c
    onsole.error(err.stack);
    next(err);
}

const clientErrorHandler=(err,req,res,next)=>
{
    if(req.xhr)
    {
        res.status(500).send("Some this went wrong");
    }
    else{
        next(err);
    }
}

const genericError=(err,req,res,next)=>
{
    res.status(500);
    res.render('error',err);

}

app.use(logerrors);
app.use(clientErrorHandler);
app.use(genericError);


app.get("/syncerror",(_req,_res)=>
{
    throw new Error("Some thing went wrong");
});

app.get("/readdata",(req,res,next)=>
{
    fs.readFile("demo.txt",(err,data)=>
    {
        if(err)
        {
            next(err);
        }
        else
        {
            res.send(data);
        }
    })
})

app.get("/readdetails",[
    (req,res,next)=>
    {
      fs.readFile("demo.txt",(err,data,next))
    },
    (req,res)=>
    {
        res.send("Nested Function is executing");
    }
]);

app.use((err, req, res, next) => 
{
  console.error("Error caught", err.message);
  res.status(500).send(`Internal Server Error ${err.message}`);
});

app.listen(PORT,()=>
{
    console.log("Sever is running on port 4000")
})