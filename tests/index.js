const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');

test('prints the same single line it saves to entry.txt', (t) => {
  const temp = mkdtempSync(join(__dirname, 'run-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const output = join(temp, 'output');
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: output },
    encoding: 'utf8',
  });
  const file = readFileSync(join(output, 'entry.txt'), 'utf8');
  assert.equal(stdout, file);
  assert.match(file, /^[^\r\n\u2028\u2029]+\n$/u);
  const line = file.slice(0, -1);
  assert.ok(line.trim().length > 0);
  assert.ok([...line].length <= 160);
});
