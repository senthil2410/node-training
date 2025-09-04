import fs from "fs";
import { open, writeFile } from "node:fs/promises";

fs.open("text.txt", "w+", (err, fd) => {
  if (err) {
    console.error("error", err);
    return;
  }
  console.log("File descriptor", fd);
});

async function filedescriptor() {
  const filePath = "text.txt";

  await writeFile(filePath, "File descriptor", { flag: "w" });


    const filehandle = await open(filePath, "r");
    console.log(filehandle.fd);

    const content = await filehandle.readFile({ encoding: "utf8" });
    console.log(content);

    if (filehandle) {
      await filehandle.close();
    }
  
}

filedescriptor();
