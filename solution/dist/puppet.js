import { dot, line, poly, rect, grad, ink, gold, ivory, mint, red } from './art.js';
export function puppet(c, a, id, clock) {
    const fox = id === 0, tiger = id === 2;
    const main = fox ? '#c72a2e' : tiger ? '#8b3182' : '#116383', light = fox ? '#ff6842' : tiger ? '#fda53e' : '#4bd6d1', dark = fox ? '#701933' : tiger ? '#501b46' : '#103253';
    const pose = a.pose, t = a.t, walk = pose === 'walk', guard = pose === 'guard', roll = pose === 'dodge', hurt = pose === 'hurt';
    const cut = pose === 'cut', heavy = pose === 'heavy', swing = heavy || cut || pose === 'strike', first = cut ? 7 : heavy ? 43 : 31;
    const prep = swing && t < first, slash = swing && t >= first;
    const k = prep ? -Math.min(1, t / 5) : slash ? Math.min(1, Math.max(0, 1 - (t - first - 5) / 10)) : 0;
    const sway = Math.sin(clock * 0.085), leg = walk ? Math.sin(t * 0.27) : 0;
    c.save();
    if (a.flash > 2)
        c.filter = 'brightness(1.9)';
    if (pose === 'down') {
        c.translate(-50, -14);
        c.rotate(-1.34);
        c.scale(0.8, 0.8);
    }
    if (tiger)
        c.scale(1.06, 1.06);
    function part(f, p, edge = ink, w = 3) {
        poly(c, f, p, edge, w);
    }
    function joint(x, y, r = 6) {
        dot(c, x, y, r, gold, r, ink, 2);
        dot(c, x, y, 2.4, ink);
    }
    const hip = guard || roll ? -64 : -87 + Math.abs(leg * 7) + sway * 2 + Math.max(k * 11, 0);
    for (const d of [-1, 1]) {
        const x = d * (49 + leg * 32 + Math.max(k * 12, 0)), y = a.y ? (d < 0 ? -36 : -10) : Math.min(0, Math.cos(t * 0.27) * d * 14) * (walk ? 1 : 0);
        const nx = x * 0.72 + 15, ny = (hip + y) * 0.5 - 5;
        line(c, ink, 29, 0, hip, nx, ny, x, y - 9);
        line(c, d < 0 ? dark : main, 20, 0, hip, nx, ny);
        line(c, gold, 3, nx - 7, ny, x - 7, y - 9);
        joint(nx, ny, 8);
        part(ink, [
            x - 9,
            y - 21,
            x + 9,
            y - 23,
            x + 12,
            y - 13,
            x + 26,
            y - 9,
            x + 28,
            y - 3,
            x - 12,
            y - 3,
        ]);
        line(c, ivory, 3, x - 12, y - 2, x + 29, y - 2);
        line(c, light, 4, x - 9, y - 19, x + 10, y - 20);
    }
    c.translate(0, hip);
    c.rotate(hurt ? -0.36 : roll ? 0.52 : guard ? 0.08 : k * 0.27 + 0.07);
    // Flowing ribbons anchored under the mask
    for (const d of [1, -1]) {
        c.save();
        c.translate(-9, -54);
        c.rotate(d * 0.12 + sway * 0.08 + (hurt ? 0.4 : 0));
        const f = d === 1 ? light : main;
        const h = Math.sin(clock * 0.12 + d) * 10;
        part(f, [
            0,
            -6,
            -40,
            -15,
            -90,
            2 + h,
            -132,
            h - 1,
            -158,
            h - 17,
            -147,
            h + 6,
            -165,
            h + 13,
            -109,
            h + 20,
            -58,
            9,
            0,
            10,
        ], ink, 2);
        poly(c, d === 1 ? main : dark, [-42, -12, -85, h + 14, -120, h + 16, -84, h + 19, -23, 4]);
        line(c, gold, 2, -146, h + 9, -112, h + 14, -80, h + 8, -35, -5);
        c.restore();
    }
    const ax = guard ? 23 : roll ? -38 : -46 - 24 * k;
    line(c, ink, 25, -14, -45, ax, -18, ax - 17, -41);
    line(c, dark, 17, -14, -45, ax, -18);
    joint(ax, -18);
    dot(c, ax - 17, -41, 11, ink);
    line(c, gold, 4, ax - 17, -31, ax - 5, -39);
    // Lamellar coat, bound with an articulated belt
    part(main, [-20, -13, 18, -14, 54, 24, 21, 41, -5, 24, -45, 48, -90, 33, -46, 11]);
    part(dark, [-16, -9, 7, 2, -41, 41, -84, 32, -38, 8], ink, 2);
    line(c, gold, 3, -78, 28, -46, 35, -13, 10, 21, 33, 45, 22);
    for (let i = -2; i <= 1; i++)
        line(c, light, 2, i * 8, -5, i * 19, 23);
    part(main, [-22, 0, -36, -54, -8, -70, 24, -57, 23, -25, 16, 2]);
    part(dark, [-28, -57, -8, -62, 19, -25, 14, -7, -12, -36]);
    line(c, ivory, 5, 19, -58, -12, -17);
    part(ink, [-24, -14, 20, -12, 22, 0, -24, 1]);
    joint(6, -6, 8);
    part(light, [-34, -67, 1, -61, 27, -67, 22, -50, -9, -44, -34, -51]);
    line(c, gold, 3, -30, -57, -8, -51, 20, -56);
    // Animal masks
    c.save();
    c.translate(2, -90);
    c.rotate(-k * 0.22 + (hurt ? -0.15 : guard ? 0.22 : 0));
    dot(c, -4, -4, 39, ink, 34);
    for (let j = 0; j < 4; j++)
        part(j % 2 ? dark : ink, [-14, -32 + j * 10, -52 - j * 6, -41 + j * 14, -38 - j * 3, -20 + j * 14, -9, 14], ink, 2);
    if (fox) {
        part(ivory, [-25, -11, -35, -57, -1, -33, 23, -32, 39, -53, 36, -8, 45, 7, 22, 24, 4, 32, -22, 19]);
        poly(c, red, [-28, -46, -7, -24, -21, -16]);
        poly(c, red, [27, -26, 36, -43, 32, -17]);
        poly(c, '#eeb98a', [-23, -10, -8, 11, 24, 22, 6, 30, -20, 18]);
        poly(c, red, [-14, -17, -8, -26, 15, -12, 3, -12, 25, 2, 0, -4]);
        poly(c, red, [-19, -5, -7, 6, 13, 9, -9, 11]);
        poly(c, ink, [-6, -10, 24, -4, 17, 2, 6, 0]);
        poly(c, ink, [32, 5, 44, 6, 37, 12]);
        line(c, red, 2, 11, 18, 24, 16, 31, 11);
        poly(c, red, [18, -18, 22, -29, 26, -18, 22, -10]);
    }
    else if (!tiger) {
        part(dark, [-41, 14, -33, -33, -54, -54, -16, -43, 4, -29, 30, -31, 38, -3, 24, 22, -14, 30]);
        part(gold, [12, 2, 37, -5, 58, 11, 62, 28, 43, 17, 18, 16]);
        poly(c, '#a45431', [21, 9, 48, 10, 60, 24, 42, 16, 24, 15]);
        part(main, [-31, -9, -62, -40, -4, -24, 29, -27, 46, -15, 9, -6, -8, 19]);
        line(c, mint, 4, -45, -32, -7, -16, 30, -21);
        poly(c, ivory, [-4, -7, 32, -12, 20, -2, 10, 0]);
        for (let j = 0; j < 3; j++)
            line(c, light, 2, -32 + j * 7, 4, -19 + j * 8, 20);
    }
    else {
        part(gold, [-32, -8, -52, -53, -13, -28, 22, -31, 34, -54, 40, -5, 49, 16, 21, 34, -14, 26]);
        part(dark, [-31, -24, 19, -12, 40, -26, 34, -7, 16, 6, -11, 3]);
        poly(c, red, [0, -11, 21, -6, 13, 0]);
        poly(c, ivory, [8, 11, 39, 6, 32, 29, 26, 17, 18, 29]);
        for (let j = 0; j < 3; j++)
            line(c, ink, 4, -27, 0 + j * 8, -6, 9 + j * 6);
    }
    joint(-23, 8, 7);
    line(c, gold, 2, -23, 14, -23, 31);
    dot(c, -23, 32, 4, light, 7);
    c.restore();
    // Front arm and blade rotate together
    const handX = guard ? 42 : roll ? 2 : 53 + (k < 0 ? 81 : 36) * k, handY = guard ? -48 : roll ? -7 : -25 + (k < 0 ? 65 : -36) * Math.abs(k) * (k < 0 ? -1 : 1);
    const elbowX = guard ? 20 : 18 + 18 * k, elbowY = guard ? -16 : -16 + Math.min(k * 42, 0);
    line(c, ink, 27, -7, -44, elbowX, elbowY, handX, handY);
    line(c, main, 19, -7, -44, elbowX, elbowY);
    line(c, light, 12, elbowX, elbowY, handX, handY);
    joint(elbowX, elbowY, 7);
    part(dark, [-31, -47, -13, -58, 10, -48, 8, -24, -14, -17, -36, -28]);
    line(c, gold, 3, -32, -35, -14, -25, 7, -32);
    joint(-12, -41, 8);
    c.save();
    c.translate(handX, handY);
    c.rotate(guard ? -1.69 : roll ? 2.96 : prep ? -0.91 + k * 1.42 : -(0.68 - 0.6 * k) + sway * 0.035);
    if (tiger)
        c.scale(1.32, 1.25);
    rect(c, -27, -6, 54, 12, ink);
    rect(c, 12, -17, 7, 34, gold);
    part(ivory, [19, -6, 81, -8, 118, -20, 96, 2, 45, 8, 19, 7], ink, 2);
    poly(c, tiger ? gold : '#74bacc', [19, -5, 80, -6, 110, -16, 91, -2, 19, 2]);
    line(c, gold, 2, 24, -2, 42, -2);
    dot(c, 0, 0, 11, ink);
    joint(0, 0, 6);
    c.restore();
    c.restore();
    if (guard || roll) {
        c.strokeStyle = roll ? ivory : mint;
        c.lineWidth = 5;
        c.beginPath();
        c.arc(-37, -91, 129, -1, 0.93);
        c.stroke();
        poly(c, '#98fff02a', [26, -198, 79, -151, 94, -81, 67, -13, 32, 10, 59, -90]);
    }
    if (slash && t < first + 9) {
        c.globalAlpha = 1 - (t - first) / 10;
        const r = heavy ? 226 : 191;
        c.beginPath();
        c.arc(0, -96, r, -1.19, 0.38);
        c.quadraticCurveTo(r - 17, -142, 23, -243);
        c.fillStyle = grad(c, -244, 224, light + '00', light, ivory);
        c.fill();
        c.beginPath();
        c.arc(0, -96, r + 9, -0.67, 0.26);
        c.strokeStyle = ivory;
        c.lineWidth = 4;
        c.stroke();
    }
    c.restore();
}
