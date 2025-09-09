import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();

const app=express();

app.use(cookieParser());

// app.use(cors(
//     {
//         origin:"http://localhost:3000",
//         credentials: true
//     }
// ))

app.get('/', (req, res) => {

  res.set({
    'Content-Type': 'application/json',        
    'Cache-Control': 'no-cache',                     
    'Connection': 'keep-alive',
    'Referrer-Policy':'no-referrer',
    'Accept-Encoding':'gzip'  
  });
  res.send(JSON.stringify({messages:"response send"}));
});

app.get('/user', (req, res) => {
  res.append({
    'Accept-Encoding': 'gzip'
  });
   res.append({
    'Accept-Encoding': 'deflate'
  });

  res.send('Header appended');
});


app.get('/login',(req,res)=>
{
    res.cookie("sessionId","senthil@123",
        {

            secure:false,
            sameSite:"lax",
            maxAge:24*60*60*100,
            path:"/",
           // expires: new Date("Wed, 10 Sep 2025 07:28:00 GMT")
        }
    )
    res.send("cookies send sucessfully");
})

app.get('/profile',(req,res)=>
{
    console.log(req.cookies);
    res.send(`The session id is ${req.cookies.sessionId}`);
});

app.listen(8000,()=>
{
    console.log("SErver is running on PORT 8000");
})
