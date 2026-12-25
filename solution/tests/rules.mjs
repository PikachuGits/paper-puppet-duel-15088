import { Duel, overlaps, seed } from '../dist/rules.js';
import { route, check, ending, target } from './sequence.mjs';
const d = new Duel();
const test = (id, ...args) => check('T' + id, d, ...args);
function step(n, k = {}) {
  for (let i = 0; i < n; i++) d.tick(k);
}
function close() {
  d.reset();
  d.e.x = d.p.x + 150;
  d.wait = 200;
}
console.log('Node', process.version, 'seed', seed);
test(
  1,
  'reduce([-4,2,-4],6)',
  0,
  [-4, 2, -4].reduce((s, v) => Math.max(0, s + v), 6),
);
d.tick({ start: true });
const energy = [d.p.stamina];
d.tick({ cut: true });
step(20);
energy.push(d.p.stamina);
step(17, { guard: true });
test(1, 'J + 20 idle + K×17', 2, d.p.stamina);
step(1, { guard: true });
energy.push(d.p.stamina);
d.tick({ cut: true });
energy.push(d.p.stamina);
test(1, 'J / guard18 / J', [6, 2, 4, 0], energy);
step(20);
d.tick({ cut: true });
test(2, 'J without stamina', ['idle', 0, 42], [d.p.pose, d.p.stamina, d.warning]);
step(180, { guard: true });
test(2, 'K×180 cap', 12, d.p.stamina);
const oldX = d.p.x;
d.tick({ left: true, right: true, unknown: true });
test(2, 'A+D+unknown', [oldX, 12, 'idle'], [d.p.x, d.p.stamina, d.p.pose]);
close();
d.tick({ cut: true });
step(5);
test(3, 'startup 1..6', [72, 6], [d.e.hp, d.p.t]);
step(1);
test(3, 'active 7', [60, 100, 13], [d.e.hp, d.score, d.e.inv]);
step(14);
test(3, 'one contact per swing', 60, d.e.hp);
close();
for (const [gap, height, hit] of [
  [184, 0, true],
  [184.1, 0, false],
  [115, 135, true],
  [115, 136, false],
  [-35, 0, false],
]) {
  d.e.x = d.p.x + gap;
  d.e.y = height;
  test(4, 'gap=' + gap + ' height=' + height, hit, overlaps(d.p, d.e, 150));
}
for (const attack of ['strike', 'heavy'])
  for (const guard of [false, true]) {
    close();
    d.e.set(attack);
    const heavy = attack === 'heavy';
    step(heavy ? 42 : 30, { guard });
    test(5, attack + ' telegraph', 100, d.p.hp);
    step(7, { guard });
    test(
      5,
      attack + (guard ? ' guarded' : ' open'),
      heavy ? (guard ? 94 : 76) : guard ? 98 : 86,
      d.p.hp,
    );
  }
close();
d.p.x = 90;
d.e.x = 225;
d.e.set('strike');
d.e.t = 30;
d.tick({ dodge: true });
test(6, 'L vs active at wall', [100, 13, 90], [d.p.hp, d.p.inv, d.p.x]);
step(11);
d.e.set('strike');
d.e.t = 30;
step(1);
test(6, 'L tick 13', [1, 100], [d.p.inv, d.p.hp]);
step(1);
test(6, 'L tick 14 -> hurt', [13, 86, 'hurt'], [d.p.inv, d.p.hp, d.p.pose]);
step(12);
d.e.set('strike');
d.e.t = 30;
step(1);
test(6, 'hurt immunity expires', 72, d.p.hp);
d.reset();
step(20, { right: true });
d.tick({ jump: true });
test(7, 'D×20 W', [396, 16], [d.p.x, d.p.y]);
step(40);
test(7, 'land', 0, d.p.y);
d.tick({ pause: true });
const before = JSON.stringify(d);
step(120, { cut: true });
test(7, 'P / J×120 frozen', true, JSON.stringify(d) === before);
d.tick({ pause: true });
step(1);
test(7, 'P resume', ['play', 62], [d.mode, d.f]);
d.reset();
step(894);
test(8, 'idle KO', ['loss', 0, 894], [d.mode, d.p.hp, d.f]);
d.tick({ restart: true });
step(3600, { guard: true });
test(8, 'K timeout', ['loss', 26, 3600], [d.mode, d.p.hp, d.f]);
close();
d.tick({ cut: true });
step(90);
test(9, 'combo at +84', 1, d.combo);
step(1);
test(9, 'combo at +85', 0, d.combo);
function run() {
  d.tick({ restart: true });
  for (const r of route) {
    if (d.mode === 'clear') d.tick({ start: true });
    for (let i = 1; i <= r.end; i++) {
      const cut = r.keys.includes(i);
      d.tick({ guard: true, cut });
      if (cut) test(10, 'K+J @' + i, ['cut', 1], [d.p.pose, d.p.t]);
    }
    test(10, 'fixed route', target(r), ending(d));
  }
  return [...ending(d), d.rng, d.moves, d.p.stamina, d.p.x, d.e.x];
}
const first = run(),
  again = run();
test(11, 'same seed, same terminal summary', first, again);
d.tick({ restart: true });
const fresh = new Duel();
fresh.reset();
test(
  12,
  'R equals fresh state incl. RNG, FX, timers',
  true,
  JSON.stringify(d) === JSON.stringify(fresh),
);
console.log('PASS T01-T12');
