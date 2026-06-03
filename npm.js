// npm local : npm i <pachage name>
// global: npm install -g <achage name>
// package.json: npm init -y

const { log } = require('console')
const _ = require('lodash')

const items = [1,[2,[3,[4]]]]
const newitems = _.flattenDeep(items)

console.log(newitems);
