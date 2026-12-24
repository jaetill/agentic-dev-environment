import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { verify, assetsOf } from './verify.mjs';

const built = '<!doctype html><script type="module" src="/assets/app.js"></script><link rel="stylesheet" href="/assets/app.css">';
const good = { '/': ['text/html', built], '/assets/app.js': ['text/javascript', ''], '/assets/app.css': ['text/css', ''] };

async function site(files, run) {
  const server = createServer((req, res) => {
    const [type, body] = files[req.url] ?? files['*'] ?? [];
    res.writeHead(type ? 200 : 404, { 'content-type': type ?? 'text/plain' }).end(body);
  }).listen(0);
  try {
    return await run(`http://localhost:${server.address().port}/`);
  } finally {
    server.close();
  }
}

// Stands in for a browser; the real one is exercised by the deploys themselves.
const browser = ({ pageError, reached = true, slowFailures = 0 } = {}) => ({
  newPage: async () => {
    const stuck = slowFailures-- > 0;
    let onError;
    return {
      on: (_, fn) => (onError = fn),
      goto: async () => pageError && onError(new Error(pageError)),
      waitForURL: async () => {
        if (stuck) await new Promise((resolve) => setTimeout(resolve, 100));
        if (stuck || !reached) throw new Error('timeout');
      },
      close: async () => {},
    };
  },
});
const fast = { built, address: 'https://sign-in/', timeout: 40, every: 10 };
const check = (files, options = {}) => site(files, (url) => verify({ url, browser: browser(), ...fast, ...options }));

test('passes when the new version is live and the app starts', async () => {
  assert.equal(await check(good), null);
});

test('fails when the old version is still served', async () => {
  assert.match(await check({ ...good, '/': ['text/html', 'old'] }), /different version/);
});

test('fails when a script is missing, also when the host answers with the home page', async () => {
  const { '/assets/app.js': _, ...rest } = good;
  assert.match(await check(rest), /app\.js answered 404/);
  assert.match(await check({ ...rest, '*': ['text/html', built] }), /app\.js is missing/);
});

test('fails when the app throws or never gets where it should', async () => {
  assert.match(await check(good, { browser: browser({ pageError: 'x is not defined' }) }), /x is not defined/);
  assert.match(await check(good, { browser: browser({ reached: false }) }), /never reached/);
});

test('tries again after a slow failure', async () => {
  assert.equal(await check(good, { browser: browser({ slowFailures: 2 }) }), null);
  assert.match(await check(good, { browser: browser({ slowFailures: 3 }) }), /never reached/);
});

test('refuses to run without something to look for', async () => {
  assert.match(await check(good, { address: '' }), /blank page would pass/);
});

test('only looks at the page\'s own files', () => {
  assert.deepEqual(assetsOf('<script src="https://cdn.x/a.js"></script><link rel="icon" href="/i.svg"><script src="./b.js"></script>', 'https://a.b/c/'), ['https://a.b/c/b.js']);
});
