import fs from "fs";
import http from "http";
import dotenv from "dotenv";
dotenv.config();

const PORT =process.env.PORT||7000;

const server=http.createServer();

server.on("request",(req,res)=>
{
    if(req.method==="GET"&&req.url==="/getaudio")
    {
        const filePath="sample.mp3";

         const stats = fs.statSync(filePath);

        res.writeHead(200,
            {
                "Content-type":"audio/mp3",
                "Content-Length":stats.size,
            }
        )
        const readStream = fs.createReadStream(filePath);

         readStream.on("data", (chunk) => {
            console.log("chunks of data",chunk);
         })

          readStream.on("end", () => {
          console.log("Streaming complete");
           });

           readStream.on("error",()=>
            {
                res.end("Server error");
            })
    }

})

server.listen(PORT,()=>
{
    console.log("Server is listening on PORT ",PORT)
})

