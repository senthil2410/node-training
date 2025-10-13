import express from "express";
import multer from "multer";
import path from "path";
import { handleAddImage } from "../controller/imageContoller.js";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({

  destination: (_req, _file, cb) => {
    cb(null, path.resolve(__dirname, "../../uploadimages"));
  },
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname);
    const base = path.basename(file.originalname);
    const uniqueFile = `${base}-${Date.now}-${extension}`;
    cb(null, uniqueFile);
  },
});

const upload = multer({ storage }).array("images", 2);

router.post("/imageupload", upload, handleAddImage);

export default router;
