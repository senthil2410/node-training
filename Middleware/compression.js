import express from "express";
import compression from "compression";

const app=express();

app.use(compression());

app.get("/datastream",(_req,res)=>
{
    res.setHeader('Content-Type','text/event-stream');
    res.setHeader('Cache-Control','no-cache');

    const timer=setInterval(()=>
    {
        res.send('Event stream messages');

        res.flush();

    },2000);

    res.on("close",()=>
    {
        clearInterval(timer);
    })
});

app.listen(5000,()=>
{
    console.log("Server is running on PORT 5000");
})
