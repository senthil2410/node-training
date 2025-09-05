import { URL } from "node:url";

const inputurl = new URL(
  "https://user:pass@sub.example.com:8080/p/a/t/h?query=string#hash"
);

const parseurl = URL.parse(inputurl);

console.log(parseurl);

const inputurl1 = new URL("https://fakestoreapi.com/users/1");

console.log(inputurl1.hostname);

console.log(inputurl1.pathname);


const inputurl2 = new URL("https://fakestoreapi.com");
inputurl2.pathname = "/users";
inputurl2.search = "&name=senthil";
inputurl2.hash = "#9500";

console.log(inputurl2.href);

const inputurl3 = new URL("/users", "https://fakestoreapi.com");

console.log(inputurl3);
const inputurl4 = new URL("https://abc:788@example.com");

console.log(inputurl4.hostname);

console.log(inputurl4.origin);

console.log(inputurl4.username);

console.log(inputurl4.password);

console.log(URL.canParse("/users", "https://fakestoreapi.com"));

console.log(URL.canParse("users", "fake store "));

const inputurl5=new URL("https://fakestoreapi.com/?users=senthil&age=23");

console.log(inputurl5.searchParams.get("users"));

console.log(inputurl5.searchParams.get("age"));

inputurl5.searchParams.append("place","palani");

inputurl5.searchParams.delete("age");

console.log(inputurl5.href);

const params=new URLSearchParams([
    ['name','Thangaraj'],
    ['age','50'],
    ['place','palani']
]);

console.log(params);

const url="https://fakestoreapi.com/?"+params.toString();
console.log(url);
