import express from "express";
import dotenv from "dotenv";
dotenv.config();


const app=express();

const PORT=process.env.PORT||8000;

app.use('/user',(_req,res,next)=>
{
    const isAuthenticated=false;

    if(!isAuthenticated)
    {
        return res.status(401).send("Unauthorized Users");
    }
    next();
})

app.get('/user',(_req,res)=>
{
    res.send('First Program');
});

app.get('/getdata',(_req,res)=>
{
    res.status(201).send("get method without middlware");
})

app.post('/user',(_req,res)=>
{
    res.send('Post Methods');
})

app.post('/postdata',(_req,res)=>
{
    res.status(201).send("post method without middlware");
})

app.put('/user',(_req,res)=>
{
    res.send('Put method')
});


app.delete('/user',(_req,res)=>
{
    res.send('regex path pattern');
});

app.get(/.*kumar$/, (req, res) => 
{
  res.send('regex path pattern should end with kumar')
});

app.get('/dept/:deptId/users/:userId',(req,res)=>
{
    res.send(`The Parameters are ${JSON.stringify(req.params)}`);
})

// app.get('/user/:userId(\\d+)',(req,res)=>
// {
//     res.send(`The Parameters are ${JSON.stringify(req.params)}`);
// })

app.get('/userdetails',(_req,_res,next)=>
{
    console.log("The response will be passed to next callback");
    next();
    (req,res)=>
    {
        res.write("The callback function is executing");
        res.end();

    }
})

app.get('/userdetails/:userId',(req,res)=>
{
    res.statusCode(200);
    res.json({name:"Senthil Kumar"});

})

app.get(/u/,(_req,res)=>
{
    res.send("Any path URL having an u");
})

app.get('/download',(req,res)=>
{
    res.download('demo.txt');
})

app.get('/redirect',(req,res)=>
{
    res.redirect('www.google.com');
})

app.listen(4000,()=>{
    console.log(`The server is running on 4000`);
})