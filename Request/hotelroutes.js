import express from "express";

const router=express.Router();

router.get('/booking',(_req,res)=>
{
    res.send("booking page");
});

router.get('/booking/:id',(req,res)=>
{
    console.log(req.baseUrl);
    console.log(req.hostname);
    console.log(req.ips);
    console.log(req.method);
    console.dir(req.path);
    console.dir(req.protocol);
    console.dir(req.subdomains);
    console.dir(req.stale);
    res.send("hotel id");
});

router.post('/booking',(req,res)=>
{
    const{id,hotelname}=req.body;

    console.log(id,hotelname);

    res.status(201).send({messages:"userdata posted sucessfully"});

})

router.post('/check/params',(req,res)=>
{
  
   if (req.is('json')) 
    {
    res.send('Content-Type is JSON');
    } 
   if (req.is('html')) 
   {
    res.send('Content-Type is HTML');
   }

})


export default router;