import express from "express";
import timeout from "connect-timeout";

const app = express();

app.use(timeout('5s')); 

app.use((req, res, next) => {
  if (!req.timedout) next();
});

app.get('/', (req, res) => {
  setTimeout(() => {  
    if (!req.timedout) {
      res.send('Response after delay');
    }
  }, 6000);
});

app.listen(4000,()=>
{
    console.log("Server is running on port 4000");
})