// Optional live playback: normal URL, real clock, only Playwright keys drive combat.
import { chromium } from 'playwright';
import { serve } from '../serve.mjs';
import { check } from './sequence.mjs';
const browser = await chromium.launch();
const server = await serve();
try {
  const p = await browser.newPage();
  await p.goto('http://127.0.0.1:' + server.address().port + '/');
  await p.waitForFunction(() => window.arena);
  console.log(process.version, 'Chromium', browser.version(), 'real time');
  const read = () => p.evaluate(() => window.arena.read());
  const press = (k) => p.keyboard.press(k);
  for (const stage of [1, 2]) {
    await press('Enter');
    await p.waitForFunction(() => window.arena.read().mode === 'play');
    await p.keyboard.down('k');
    let s = await read(),
      last = -30;
    const deadline = Date.now() + 85000;
    while (s.mode === 'play' && Date.now() < deadline) {
      const { p: hero, e, f } = s;
      if (
        hero.pose === 'guard' &&
        f - last >= 20 &&
        hero.stamina >= 4 &&
        Math.abs(hero.x - e.x) < 198 &&
        e.pose !== 'guard' &&
        !(e.pose === 'heavy' && e.t >= 17 && e.t < 49) &&
        !(e.pose === 'strike' && e.t > 21 && e.t <= 35)
      ) {
        console.log(
          JSON.stringify({
            stage,
            frame: f,
            action: 'J with K held',
            hp: hero.hp,
            energy: hero.stamina,
            foe: e.pose,
            foeHP: e.hp,
          }),
        );
        await press('j');
        last = f;
      }
      await p.waitForTimeout(20);
      s = await read();
    }
    await p.keyboard.up('k');
    check('L' + stage, s, 'clear via realtime keyboard', stage === 1 ? 'clear' : 'win', s.mode);
    console.log(JSON.stringify({ stage, frame: s.f, score: s.score, hp: s.p.hp, peak: s.peak }));
  }
  await press('r');
  await p.waitForFunction(() => window.arena.read().mode === 'play');
  await p.waitForFunction(() => window.arena.read().mode === 'loss', null, { timeout: 45000 });
  let s = await read();
  check('L3', s, 'idle after R', ['loss', 0], [s.mode, s.p.hp]);
  await press('Enter');
  await p.waitForFunction(() => window.arena.read().mode === 'play');
  s = await read();
  check('L4', s, 'Enter after defeat', [1, 100, 6, 0], [s.stage, s.p.hp, s.p.stamina, s.score]);
} finally {
  await browser.close();
  server.close();
}
