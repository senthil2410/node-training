import {createBrotliCompress,createBrotliDecompress} from 'node:zlib';
import {createReadStream,createWriteStream} from 'node:fs';
import { pipeline } from 'node:stream';
import { promisify } from 'node:util';

const pipe = promisify(pipeline);

const inputFile = './demo.txt';
const compressedFile = './demo.txt.br';
const decompressedFile = './demounzipped.txt';


const compressFile = async () => 
{
  try 
  {
    await pipe(
      createReadStream(inputFile),
      createBrotliCompress(),
      createWriteStream(compressedFile)
    );
    console.log("File compressed successfully with Brotli compresser");
  } 
  catch (err) {
    console.error("Compression failed", err);
  }
};

const decompressFile = async () => {
  try 
  {
    await pipe(
      createReadStream(compressedFile),
      createBrotliDecompress(),
      createWriteStream(decompressedFile)
    );
    console.log("File decompressed successfully Brotli compresser");
  } 
  catch (err) 
  {
    console.error("Decompression failed:", err);
  }
};

await compressFile();

await decompressFile();
