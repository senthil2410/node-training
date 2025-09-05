import { Buffer } from "node:buffer";
import fs from "fs";

const buf1=Buffer.alloc(10);
console.log(buf1);

const buf2=Buffer.alloc(10,1);
console.log(buf2);

const buf3=Buffer.from([2,5,7,8]);
console.log(buf3);

const buf4= Buffer.from("Senthil",'utf-8');
console.log(buf4.toString("base64"));

const buf5=Buffer.from([5,10,4,17]);
const uint32array=new Uint32Array(buf5);
console.log(uint32array);

const buffer=Buffer.alloc(20);

fs.open('demo.txt','r',(error,fd)=>
{
    if(error)
    {
        throw error;
    }
    
fs.read(fd, buffer, 0, buffer.length, 0, (err, bytesRead, buffer)=>
{
    if (err)
    {
       throw err;
    }
    console.log(bytesRead);
    console.log(buffer.toString('utf-8',0, bytesRead));

    fs.close(fd, () => {});
})
})




