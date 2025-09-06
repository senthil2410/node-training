import util from "util";
import EventEmitter from 'events';

const log = util.debuglog('UTILS');
const person = { name:"Senthil"};
log(person);

const message = util.format(
  'Name:%s and age:%d',
  'Senthil',
   23
);
console.log(message);

const capitalizeFirstLetter=(words)=>
{
  return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export default util.deprecate(
  capitalizeFirstLetter,
  'This is a deprecated method'
);

function MyEmitter() {
  EventEmitter.call(this);
}


util.inherits(MyEmitter, EventEmitter);

const myEmitter = new MyEmitter();

myEmitter.on('custom', () => {
  console.log('custom events occured');
});

myEmitter.emit('custom');

