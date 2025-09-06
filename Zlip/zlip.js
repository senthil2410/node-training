import { createGzip, createGunzip } from 'node:zlib';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream';
import { promisify } from 'node:util';

const pipe = promisify(pipeline);

const inputFile = './demo.txt';
const zippedFile = './demo.txt.gz';
const unzippedFile = './demounzipped.txt';

const  compressFile=async() =>{
  try 
  {
    await pipe(
      createReadStream(inputFile),
      createGzip(),
      createWriteStream(zippedFile)
    );

    console.log("File-compreseed sucessfully");
  }
 catch(err)
 {
  console.log("compression failed");
 }
 
}

compressFile();


const  decompressFile=async() =>
{
    try 
    {
      await pipe(

      createReadStream(zippedFile),
      createGunzip(),
      createWriteStream(unzippedFile)
    );

    console.log("File-decompreseed sucessfully");

    }
    catch(err)
    {
      console.log("compression failed");
    }

}

decompressFile();





