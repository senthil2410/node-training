import fs from "node:fs";
import { stat } from "node:fs/promises";

fs.stat("text.txt", (err, stats) => {
  if (err) {
    console.error("Error", err);
    return;
  } else {
    console.log("size", stats.size, "bytes");

    console.log("modified:", stats.mtime);

    console.log("created", stats.birthtime);

    console.log("device type", stats.dev);

    console.log("last access", stats.atime);

    console.log("last change", stats.ctime);
  }
});

console.log("asynchrnoush  fetching file details");

async function getStats() {
  try {
    const stats = await stat("text.txt");

    console.log("Size", stats.size, "bytes");

    console.log("modified", stats.mtime);

    console.log("created", stats.birthtime);

    console.log("device type", stats.dev);

    console.log("last access", stats.atime);

    console.log("last cahnge", stats.ctime);
  } catch (err) {
    console.error("Error", err.message);
  }
}

getStats();
