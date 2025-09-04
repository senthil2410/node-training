import os from 'node:os';
import { uptime } from 'node:process';

console.log(os.platform());

console.log(os.arch());

console.log("Total memory",os.totalmem());

console.log("Free memory",os.freemem());

console.log("Home directory",os.homedir());

console.log("Host name",os.hostname());

console.log("Time",os.uptime());

console.log("cpu",os.cpus());

console.log("network",os.networkInterfaces());


