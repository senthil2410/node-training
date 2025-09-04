import EventEmitter from "node:events";

const eventEmitter = new EventEmitter();

eventEmitter.on("start", () => {
  console.log("started");
});

eventEmitter.emit("start");

eventEmitter.once("runsonetime", () => {
  console.log("Once event");
});

eventEmitter.emit("runsonetime");

eventEmitter.emit("runsonetime");

const displayname = () => {
  console.log("Senthil");
};

eventEmitter.addListener("clickname", displayname);

eventEmitter.emit("clickname");

eventEmitter.removeListener("clickname", displayname);

eventEmitter.emit("clickname");

eventEmitter.on('error', (err) => {
  console.error('Error', err.message);
});

eventEmitter.emit('error', new Error('THere is an '));

