import { EventEmitter, once } from "events";

const emitter = new EventEmitter();

emitter.on("data", (content) => {
  console.log(content);
});

emitter.on("error", (err) => {
  console.log(err);
});

//emitter.removeAllListeners("data");

emitter.setMaxListeners(12);

emitter.emit("data", "Nodejs");

emitter.emit("data", "Nodejs");

emitter.emit("error", new Error("There is some error"));

for (let i = 0; i < 11; i++) {
  emitter.on("message", (msg) => {
    console.log(msg);
  });
}

emitter.once("once", () => {
  console.log("onetime event");
});

emitter.emit("once");

const function1 = async(event) => {
  console.log(event.type);
};

const target = new EventTarget();

target.addEventListener("event-target", function1);

target.dispatchEvent(new Event("event-target"))

async function promiseRace() {
  await Promise.all([once(emitter, "Senthil"), once(emitter, "Kumar")]);
}

process.nextTick(() => {
  emitter.emit("Senthil");
  emitter.emit("Kumar");
});

promiseRace().then(() => console.log("Promise exectuted sucessfully"));
