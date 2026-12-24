import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function check(code) {
  const file = join(mkdtempSync(join(tmpdir(), 'lambda-')), 'handler.js');
  writeFileSync(file, code);
  return spawnSync('node', [fileURLToPath(new URL('check.cjs', import.meta.url)), file], { encoding: 'utf8' });
}

test('accepts a file that sets up AWS clients while loading', () => {
  const run = check(`
    const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
    const { DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');
    const db = DynamoDBDocumentClient.from(new DynamoDBClient({}));
    exports.handler = async () => db.send({});`);
  assert.equal(run.status, 0, run.stdout);
});

test('rejects a missing package, a crash while loading, and a file without a handler', () => {
  assert.match(check("require('not-installed')").stdout, /Cannot find module 'not-installed'/);
  assert.match(check('undefinedThing()').stdout, /undefinedThing is not defined/);
  assert.match(check('exports.other = 1').stdout, /exports no handler/);
});
