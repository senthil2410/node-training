import http from "http";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer();

server.on("request", (request, response) => {
  if (request.method === "GET" && request.url === "/getvideo") {
    const filePath = "sample.mp4";

    const stat = fs.statSync(filePath);

    response.writeHead(200, 
    {
      "Content-Type": "video/mp4",
      "Content-Length": stat.size,
    });

    const readStream = fs.createReadStream(filePath);
    
    readStream.pipe(response);

    readStream.on("error",(err)=>
    {
      response.statusCode = 500;
      response.end("Server error");
    })
  }

  else {
    response.statusCode = 404;
    response.end("Not Found");
  }

});

server.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
