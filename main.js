import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import imageRoutes from "./practice/routes/imageRoutes.js";
import userRoutes from "./practice/routes/userRoutes.js"
import compression from "compression";
import cookieParser from "cookie-parser";

dotenv.config();

const PORT = process.env.PORT;
console.log(PORT);
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({origin: 'http://localhost:3000',credentials:true}));

app.use(compression({ level: 6 }));
app.use(compression({ threshold: 512 }));

app.use(cookieParser());


app.use("/static", express.static("Public"));

app.use("/image", imageRoutes);
app.use("/user",userRoutes);


app.use((_req, res) => {
  res.status(404).json({ error: "Route not Found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(5000, () => {
  console.log(`Server is running on 5000`);
});
