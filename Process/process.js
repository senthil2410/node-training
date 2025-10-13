import { cpus } from 'node:os';

console.log('Node js version',process.version);

console.log('Platform', process.platform);

console.log('architecture', process.arch);

console.log('CPU Count', cpus().length);

console.log('Process ID', process.pid);

console.log('Executable Path', process.execPath);

//console.log('Environment Variables', process.env);

console.log('Command line', process.argv);

console.log('file directory', process.cwd());

console.log('time', process.uptime());

console.log('environment variable', process.env);

process.on('beforeExit', (code) => {
  console.log('Bofore Exit',code);
});

process.on('exit', (code) => {
  console.log("Process EXited",code);
});