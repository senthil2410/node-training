import cluster from "node:cluster";
import os from "node:os"
import http from "http"
import process from 'node:process';

if(cluster.isPrimary)
{

   const cpuLength= os.cpus().length;

   console.log(`Master process PID:${process.pid}`);

   console.log("Total number of cpu",cpuLength);

    for (let i = 0; i < cpuLength; i++) 
    {
      const worker=  cluster.fork();
    
    worker.on('online', () => 
     {
      console.log(`Worker ${worker.process.pid} is online`);
    });

     worker.on('disconnect', () => 
    {
      console.log(`Worker ${worker.process.pid} has disconnected`);
    });

  
    worker.on("exit",(worker,code)=>
    {
        console.log(`Work  ${worker.process.pid} is exited with ${code}`);
        cluster.fork();
    })
    }

} 

  else
  
   {
    const server = http.createServer((req, res) => {
        if (req.url === "/post" && req.method === "GET") 

          {
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(`Handled by worker PID ${process.pid}\n`);
        } 
        else {
            res.statusCode = 404;
            res.end("Not Found");
        }
    });

    const PORT = 4000;
    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT} - PID: ${process.pid}`);
    
    });
}
  
