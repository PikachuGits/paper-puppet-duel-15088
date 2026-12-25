import assert from 'node:assert/strict';
export const route = [
  { keys: [198, 222, 246, 324, 366, 432], end: 438, mode: 'clear', points: 2600, health: 100, peak: 6 },
  {
    keys: [144, 198, 222, 294, 342, 420, 462, 522, 600, 642],
    end: 648,
    mode: 'win',
    points: 8450,
    health: 70,
    peak: 10,
  },
];
export function check(id, s, action, expected, actual) {
  console.log(JSON.stringify({ id, stage: s.stage, frame: s.f, action, expected, actual }));
  assert.deepStrictEqual(actual, expected, id + ' ' + action);
}
export function ending(s) {
  return [s.mode, s.f, s.score, s.p.hp, s.peak, s.e.hp];
}
export function target(r) {
  return [r.mode, r.end, r.points, r.health, r.peak, 0];
}
