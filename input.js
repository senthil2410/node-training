import readline from "readline"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
console.count("Senthil");
console.count("Senthil");

//console.clear();

const timeout = () => {
  setInterval(() => {
    console.log("Time");
  }, 4000);
};

console.time('start');

rl.question("Enter the id", (id) => {
  console.log(id);
  console.timeEnd('start');
   rl.close();
});
