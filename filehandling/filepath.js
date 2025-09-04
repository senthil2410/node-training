import path from "node:path";

const filePath =
  "/home/senthilthangaraj/Downloads/nodejs/filehandling/text.txt";

const directory = path.dirname(filePath);

console.log(directory);

const filename = path.basename(filePath);

console.log(filename);

const extension = path.extname(filePath);

console.log(extension);

const withoutextension = path.basename(filePath, extension);

console.log(withoutextension);

const joinpath = path.join(
  "home",
  "senthilthangaraj",
  "Downloads",
  "nodejs",
  "filehandling",
  "text.txt"
);

console.log(joinpath);

const parsed = path.parse(filePath);

console.log(parsed);

console.log(path.resolve("images", "photo.png"));

console.log(path.normalize("/home///documents/index.js"));
