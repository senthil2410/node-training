import repl from "node:repl";

const name = "Senthil";
let count = 0;
const counter = () => {
  count++;
  console.log(count);
};
setInterval(counter, 1000);
const serverRepl = repl.start("> ");
serverRepl.context.name = name;
serverRepl.context.counter = counter;
