// index.js
const Pipeline = require('./core/pipeline');
const upperCase = require('./plugins/upperCase');
const exclamation = require('./plugins/exclamation');
const replace = require('./plugins/replace');

const pipeline = new Pipeline();
pipeline.use(replace).use(upperCase).use(exclamation);

const result = pipeline.run('hello world');
console.log(`[Result] ${result}`);
