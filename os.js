const { log } = require('console')
const os = require('os')

// user info
const user = os.userInfo()
console.log(user);

console.log(`the system Uptime is ${os.uptime()} sec`);

const curentOs = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem(),
}

console.log(curentOs)