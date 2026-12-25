import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { serve } from '../serve.mjs';
import { route, check, ending, target } from './sequence.mjs';
const output = process.env.SHOTS || 'shots';
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const server = await serve();
try {
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (!r.ok()) errors.push(String(r.status()));
  });
  console.log('Chromium', browser.version());
  const read = () => p.evaluate(() => window.arena.read());
  const press = (k) => p.keyboard.press(k);
  const down = (k) => p.keyboard.down(k);
  const up = (k) => p.keyboard.up(k);
  const load = async (suffix) => {
    await p.goto(url + suffix);
    await p.waitForFunction(() => window.arena);
  };
  const shot = async (name) => {
    await p.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))),
    );
    await p.screenshot({ path: output + '/' + name + '.jpg', type: 'jpeg', quality: 92 });
  };
  await load('');
  await press('Enter');
  await p.waitForFunction(() => window.arena.read().mode === 'play');
  await down('d');
  await p.waitForFunction(() => window.arena.read().p.x >= 326);
  await up('d');
  await press('p');
  await p.waitForFunction(() => window.arena.read().mode === 'pause');
  const live = await read();
  await p.waitForTimeout(150);
  check('B1', live, 'realtime Enter D P', true, (await read()).f === live.f && live.p.x >= 326);
  await load('?step');
  const step = async (n) =>
    p.evaluate((frames) => {
      window.arena.step(frames);
      return window.arena.read();
    }, n);
  async function tap(key, n = 1) {
    await press(key);
    return step(n);
  }
  let s = await step(1);
  check('B2', s, 'boot', 'title', s.mode);
  await shot('01-title');
  s = await tap('Enter');
  check('B2', s, 'Enter', ['play', 0, 6], [s.mode, s.f, s.p.stamina]);
  await down('a');
  s = await step(10);
  await up('a');
  check('B2', s, 'A ×10', 246, s.p.x);
  s = await tap('w');
  check('B2', s, 'W', 16, s.p.y);
  await step(40);
  s = await tap('l');
  check('B2', s, 'L', [13, 'dodge'], [s.p.inv, s.p.pose]);
  await tap('p');
  s = await tap('j', 50);
  check('B3', s, 'pause J×1 + wait', ['pause', 52, 6], [s.mode, s.f, s.p.stamina]);
  await shot('02-pause');
  s = await tap('p');
  check('B3', s, 'resume', 'play', s.mode);
  await tap('r');
  s = await tap('j', 21);
  check('B4', s, 'J', 2, s.p.stamina);
  await down('k');
  s = await step(18);
  await up('k');
  check('B4', s, 'K×18', 4, s.p.stamina);
  s = await tap('j');
  check('B4', s, 'J', 0, s.p.stamina);
  await tap('r');
  s = await step(894);
  check('B5', s, 'idle KO', ['loss', 0], [s.mode, s.p.hp]);
  await shot('03-loss');
  s = await tap('Enter');
  check('B5', s, 'Enter restart', ['play', 0, 100, 6], [s.mode, s.f, s.p.hp, s.p.stamina]);
  await step(208);
  await down('k');
  s = await step(22);
  await shot('04-warning');
  s = await step(9);
  await up('k');
  check('B6', s, 'K against first strike', [98, 'guard'], [s.p.hp, s.p.pose]);
  await shot('05-block');
  await tap('r');
  await step(236);
  s = await tap('l', 7);
  check('B6', s, 'L vs strike', [100, 'dodge'], [s.p.hp, s.p.pose]);
  s = await tap('r');
  for (const r of route) {
    if (s.mode === 'clear') s = await tap('Enter');
    await down('k');
    for (const f of r.keys) {
      await step(f - s.f - 1);
      s = await tap('j');
      check('B7', s, 'hold K, J @' + f, ['cut', 1, f], [s.p.pose, s.p.t, s.f]);
      if (s.stage === 1 && f === 198) {
        s = await step(5);
        check('B7', s, 'startup', 72, s.e.hp);
        s = await step(1);
        check('B7', s, 'strike', 60, s.e.hp);
      }
      if (s.stage === 1 && f === 246) {
        s = await step(7);
        await shot('06-combo');
      }
      if (s.stage === 2 && f === 144) {
        s = await step(39);
        await shot('08-heavy');
      }
    }
    s = await step(r.end - s.f);
    await up('k');
    check('B7', s, 'round results', target(r), ending(s));
    await shot(s.stage === 1 ? '07-clear' : '09-win');
  }
  s = await tap('r');
  check(
    'B8',
    s,
    'R after win',
    [1, 0, 0, 0, 6, 100, 'play'],
    [s.stage, s.f, s.peak, s.score, s.p.stamina, s.p.hp, s.mode],
  );
  check('B8', s, 'runtime and HTTP errors', [], errors);
  console.log('PASS B1-B8');
} finally {
  await browser.close();
  server.close();
}
