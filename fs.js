const { readFileSync , writeFileSync } = require('fs')

const first = readFileSync('./files/first.txt', 'utf8')
const second = readFileSync('./files/second.txt', 'utf8')

console.log(first,second);

writeFileSync(
    './files/result.txt',
    `Here is the result : ${first}, ${second}`,
    {flag: 'a'}
)
