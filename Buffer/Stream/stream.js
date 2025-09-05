import {pipeline} from "node:stream/promises";
import fs from "fs";
import zlip from "node:zlib";

const compress=async()=>
{
   try{
     await pipeline(
        fs.createReadStream('../Buffer/demo.txt'),
        zlip.createGzip(),
        fs.createWriteStream('../Buffer/demo.txt.gz')
     )
     console.log("File is compressed");
   }
   catch(err)
   {
         console.error(err);
   }
}

compress();

const compress1=async()=>
{
    const ac=new AbortController();
    const signal=ac.signal;

    setTimeout(()=>
    {
       ac.abort();
    },2000)
    try
    {
        await pipeline(
            fs.createReadStream('../Buffer/demo1.txt'),
            zlip.createGzip(),
            fs.createWriteStream('..Buffer/demo1.txt'),
            {signal}
        )      
    }
    catch(err)
    {
        console.error(err);
    }
}
compress1();

