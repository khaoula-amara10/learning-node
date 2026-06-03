const path = require('path');
const { fileURLToPath } = require('url');

console.log(path.sep);

const filapath = path.join('./content','mainfolder','text.txt')
console.log(filapath);

const base = path.basename(filapath)
console.log(base)

const abs = path.resolve(__dirname,'./content','mainfolder','text.txt')
console.log(abs);
