import { chromium } from 'playwright';
import { serve } from '../../starter/serve.mjs';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const output = process.env.SHOTS || 'shots';
await mkdir(output, { recursive: true });
const b = await chromium.launch();
const s = await serve();
try {
  const p = await b.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://127.0.0.1:' + s.address().port);
  await p.waitForFunction(() => window.workshop?.()?.frame > 1);
  const stage = () => p.evaluate(() => window.workshop().stage);
  assert.equal(await stage(), 1);
  await p.keyboard.down('d');
  await p.waitForTimeout(500);
  await p.keyboard.up('d');
  assert.ok(await p.evaluate(() => window.workshop().x > 300));
  await p.keyboard.press('Space');
  await p.waitForFunction(() => window.workshop().stage === 2);
  await p.waitForTimeout(100);
  await p.screenshot({ path: output + '/00-workshop.jpg', quality: 92 });
  assert.deepEqual(errors, []);
  console.log(
    'S1',
    await p.evaluate(() => window.workshop()),
    'Chromium',
    b.version(),
    'D for 500ms, Space, expected stage 2, actual',
    await stage(),
    'errors',
    errors,
  );
} finally {
  await b.close();
  s.close();
}
