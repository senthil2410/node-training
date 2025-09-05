import http from "http";
import fs from "fs";


const server=http.createServer();

server.on("request",(req,res)=>
{
    console.log(req.url);
    
    if(req.method==="POST" && req.url==="/post")
    {
        let body='';
        
        req.on("data",chunk=>
        {
            body+=chunk;
        }
        )

        req.on("end",()=>
        {
            const {image}=JSON.parse(body);

             const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
             const buffer=Buffer.from(base64Data,'base64');

             fs.writeFile("chennai.png",buffer,error=>
             {
                if(error)
                {
                    res.statusCode=500;
                    res.end("Error While Saving the file");
                }

                res.statusCode=201;
                res.end("File is uploaded successfully");
             }
             )
        })   
    }
    else if(req.method==="GET" && req.url==="/getimage")
    {
        fs.readFile("chennai.png",(err,data)=>
        {
            if(err)
            {
                res.statusCode=500;
                res.end("there is some error",err);
                return;
            }
            res.statusCode=400;
            res.setHeader("Content-Type", "application/json");
            res.end(data);
        })
    }
    else{
        res.statusCode=404;
        res.end("Not Found");
    }
})

server.listen(4000,()=>
{
    console.log("Server is running on port 4000");
})