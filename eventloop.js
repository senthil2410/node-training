console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
  queueMicrotask(() => {
    console.log("Microtask inside Timeout ");
  });
}, 0);

setTimeout(() => {
  console.log("Timeout 2");
}, 50);

queueMicrotask(() => {
  console.log("Microtask 1");
});

Promise.resolve().then(() => {
  console.log("Promise 1");
  queueMicrotask(() => {
    console.log("Microtask inside Promise ");
  });
});

console.log("End");
