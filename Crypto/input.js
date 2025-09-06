import { encrypt,decrypt } from "./symetricencrytion.js";

const content="Senthil Kumar T  Palani 624601";

const encryptedData=encrypt(content);
console.log("Encryted content",encryptedData);

try
{
  const decryptedContent=decrypt(encryptedData);
  console.log(decryptedContent);
}
catch(err)
{
  console.error("decrrytion fails",err.message);
}
