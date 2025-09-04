import fs from "node:fs";
import * as fsPromise from 'node:fs/promises';

const message="It is located near kodaikanal";

const message1="It is one of the tourist center";

fs.writeFile('text.txt',message,err=>
{
if(err)
 {
    console.log("there is some error",err);
    return;
 }

 console.log("content is written sucessfully-async");
 })

 async function writeFile() {
  try {
    await fsPromise.appendFile('text.txt', message1);
    console.log("content is written sucessfully-promise");
  } catch (err) {
    console.log(err);
  }
}

writeFile();


fs.appendFile('text.txt', message1, err => {
  if (err) {
     console.log("there is some error",err);
  } 
  else {
    console.log("content is written sucessfully-append");
  }
});