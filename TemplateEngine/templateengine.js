import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';


const app=express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.engine('ntl',(filepath,options,callback)=>
{
    fs.readFile(filepath,(err,content)=>
    {
        if(err)
        {
            return callback(err);
        }

        const rendered=content.toString()
         .replace('#name#',`<name>${options.name}</name>`)
         .replace('#place#',`<place>${options.place}</place>`)
         return callback(null,rendered);
    })
})

app.set('views',path.join(__dirname, 'myapp', 'views'));
app.set('view engine','ntl');

app.get('/', (req, res) => {
  res.render('index', { name: 'senthil', place: 'Palani' });
});

app.listen(4000,()=>
{
    console.log("Server is running on PORT  4000");
})