import crypto from "crypto";


const base64=(buffer)=>
{

     return  buffer.toString('base64');
}

const key = crypto.randomBytes(16);
const iv = crypto.randomBytes(16);


export const encrypt=(inputdata)=>
{
  const cipher=crypto.createCipheriv('aes-128-gcm',key,iv);

    const encrypted = Buffer.concat([
    cipher.update(inputdata, 'utf8'),
    cipher.final()
  ]);

  const output=cipher.getAuthTag();

   return {
    ciphertext: base64(encrypted),
    iv: base64(iv),
    output: base64(output),
    key:base64(key)
  };

}

const bufferdata=(content)=>
{
    return Buffer.from(content,'base64');
}

export const decrypt=({ciphertext,iv,output,key})=>
{
  const decryptobject=crypto.createDecipheriv('aes-128-gcm',bufferdata(key),bufferdata(iv));

  decryptobject.setAuthTag(bufferdata(output));

  const decrypteddata=Buffer.concat([
    decryptobject.update(bufferdata(ciphertext)),
    decryptobject.final()
  ])

  return decrypteddata.toString('utf-8');
}