import fs, { stat } from "node:fs";
import path from "node:path";

const readfilepath=path.resolve('text.txt');


fs.readFile(readfilepath,'utf8',(err,data)=>
{
    if(err)
    {
        console.error(err);
        return;
    }

    console.log(data);
});


const getStats=async()=>{
 
    const stats = await fs.promises.stat("text1.txt");

    console.log("Size", stats.size, "bytes");

    console.log("Modified", stats.mtime);

    console.log("Created at", stats.birthtime);

    console.log("last access", stats.atime);

}

getStats();


const writefilepath=path.resolve('text1.txt');

fs.writeFile(writefilepath,"Writefile in node js",err=>
{
if(err)
 {
    console.log("Error while writing",err);
    return;
 }

 console.log("write-file is sucessfull");
 })