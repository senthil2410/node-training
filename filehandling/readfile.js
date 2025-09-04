import fs from "node:fs";

fs.readFile("text.txt",'utf8',(err,data)=>
{
    if(err)
    {
        console.error(err);
        return;
    }

    console.log(data);
})


// synchronous

try {
  const data = fs.readFileSync('text.txt', 'utf8');
  console.log(data);
} catch (err) {
  console.error(err);
}

