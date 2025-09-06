import fs from 'fs';
import archiver from 'archiver';

const output = fs.createWriteStream('demofolder.zip');

const archive = archiver('zip', {
  zlib: { level: 9 } 
});

output.on('close', () => {
  console.log(`Zip folder ${archive.pointer()} total bytes`);
});

archive.on('warning', err => 
{
  if (err.code === 'ENOENT') 
    {
    console.warn("File not found ", err);
   } 
  else 
   {
    throw err;
   }
});

archive.on('error', err => {
    
  throw err;
});

archive.pipe(output);

archive.directory('sample/', false);

archive.finalize();
