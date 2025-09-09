import express from"express";
import multer from "multer";
import dotenv from "dotenv";
import path from "node:path";
import fs from "fs";

dotenv.config({path:path.resolve(process.cwd(),'../.env')});

const app=express();

const PORT=process.env.PORT;

const ensureDir=details=>
{
    if(!fs.existsSync(details))
    {
      fs.mkdirSync(details,{recursive:true});
    }
};

ensureDir('./uploads/images');
ensureDir('./uploads/files');

const storage=multer.diskStorage(
    {
        destination:(req,file,callback)=>
        {
            if(file.fieldname==='images')
            {
                callback(null,'./uploads/images');
            }
            else if(file.fieldname==='files')
            {
                callback(null,'./uploads/files');
            }
        },
        filename:(_req,file,callback)=>
        {

             const ext = path.extname(file.originalname);
             const baseName = path.basename(file.originalname, ext);
             callback(null, baseName + '-' + Date.now() + ext);
        }
    }
);

const upload=multer({storage});

const filecount = upload.fields([
  { name: 'images', maxCount: 1 },
  { name: 'files', maxCount: 5 }
]);

// const images=multer({dest:'image'});
// app.post('/postimage',images.single('chennai'),(req,res)=>
// {
//     console.log(req.file);
//     console.log(req.body);
// })

app.post('/postdetails',filecount,(req,res)=>
{
    console.log(req.body.name);

    console.log(req.files['images']?req.files['images'][0]:"No file uploaded");
    
    console.log('Files',req.files['files']||"No files");

    res.json(
        {
          username:req.body.username,
          image: image ? image.filename : null,
          files:req.files['files']?req.files['files'].map(f=>f.filename):[]

        })
})

app.listen(PORT,()=>
{
   console.log(`Server is running on port ${PORT}`);
})