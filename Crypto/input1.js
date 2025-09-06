import fs from "fs";
import { generateKeys, encryptPublicKey, decryptPrivateKey } from "./asymetricencryption.js";


const content = fs.readFileSync("demo.txt", "utf-8");

const { publicKey, privateKey } = generateKeys();

const encrypted = encryptPublicKey(publicKey, content);

console.log(encrypted.toString("base64"));

const decrypted = decryptPrivateKey(privateKey, encrypted);

console.log(decrypted.toString("utf8"));
