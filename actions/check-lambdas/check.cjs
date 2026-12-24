// node check.cjs <file>: fails unless the file loads and exports a handler.
// AWS adds its own SDK at run time, so a missing @aws-sdk package is expected here.
const Module = require('node:module');
const path = require('node:path');

const load = Module._load;
Module._load = function (request, ...rest) {
  try {
    return load.call(this, request, ...rest);
  } catch (err) {
    const missingSdk = err.code === 'MODULE_NOT_FOUND' && request.startsWith('@aws-sdk/') && err.message.includes(request);
    if (!missingSdk) throw err;
    return new Proxy({}, { get: () => class {} });
  }
};

const file = process.argv[2];
try {
  const { handler } = require(path.resolve(file));
  if (typeof handler !== 'function') throw new Error('it exports no handler');
  console.log(`${file} loads`);
  process.exit(0);
} catch (err) {
  console.log(`::error::${file} would not start: ${err.message.split('\n')[0]}`);
  process.exit(1);
}
