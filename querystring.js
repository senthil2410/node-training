import querystring from "node:querystring";

const parsed = querystring.parse("name=Senthil&age=23");
console.log("Object", parsed);

const object = { name: "Senthil", age: 24, place: "palani" };

const query = querystring.stringify(object);
console.log("string-url format :  ", query);

const query1 = querystring.encode(object);
console.log("url format :  ", query1);

const outputurl2 = querystring.escape("name=%%%Senthil& age=23#");
console.log(outputurl2);

const outputurl3 = querystring.unescape("name=%%%Senthil& age=23#");
console.log(outputurl3);

const parsed1 = querystring.decode("name=Senthil&age=23");
console.log("Object", parsed1);
