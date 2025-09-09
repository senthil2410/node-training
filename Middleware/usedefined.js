import express from "express";
import timeout from"timeout";
const app = express();

const time = (req, res, next) => {
  req.time = Date.now();
  console.log(time);
  next();
};
app.use(time);


app.get("/users", (req, res) => {
 const responseText=`Time is now ${req.time}`;
 res.send(responseText);
});

app.get("/user/:id",(req,res,next)=>
{
    if(req.params.id===1)
    {
        next('route');
    }
    else
    {
       res.send(`User id is ${req.params.id} and time is ${req.time}`);
    }
});

app.get("/user/:id",(req,res)=>
{
    res.send("callback function and user 1 is called");
});

app.post("/login",express.json(),(req,res)=>
{
    if(!req.body||!req.body.email||!req.body.password)
    {
        res.send("Invalid Inputs");
        return;
    }
    res.send(`Username is ${req.body.email} and password is ${req.body.password} and address is ${req.body.address}`);

})

app.listen(4000,()=>
{
    console.log(`Server is running on port 4000`);
});
