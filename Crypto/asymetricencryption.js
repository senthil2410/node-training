import crypto from "crypto";

export const generateKeys=()=>
{
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});
 return {privateKey,publicKey}
}

export const encryptPublicKey=(publicKey,content)=> {
  return crypto.publicEncrypt(publicKey, Buffer.from(content));
}

export const decryptPrivateKey=(privateKey, content)=> {
  return crypto.privateDecrypt(privateKey, content);
}


