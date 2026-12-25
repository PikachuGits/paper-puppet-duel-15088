export const ink = '#10182c', gold = '#efbd70', ivory = '#fff2c9', red = '#de4534', mint = '#67f4d0';
export function poly(c, f, pts, s = '', w = 1) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2)
        c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fillStyle = f;
    c.fill();
    if (s) {
        c.strokeStyle = s;
        c.lineWidth = w;
        c.stroke();
    }
}
export function line(c, s, w, ...pts) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2)
        c.lineTo(pts[i], pts[i + 1]);
    c.strokeStyle = s;
    c.lineWidth = w;
    c.stroke();
}
export function dot(c, x, y, r, f, h = r, s = '', w = 1) {
    c.beginPath();
    c.ellipse(x, y, r, h, 0, 0, Math.PI * 2);
    c.fillStyle = f;
    c.fill();
    if (s) {
        c.strokeStyle = s;
        c.lineWidth = w;
        c.stroke();
    }
}
export function rect(c, x, y, w, h, f) {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
}
export function grad(c, y, h, ...colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((f, i) => g.addColorStop(i / (colors.length - 1), f));
    return g;
}
export function label(c, t, x, y, n, f = ivory, align = 'center', song = false) {
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.font =
        'bold ' +
            n +
            'px ' +
            (song
                ? '"Kaiti SC","STKaiti","KaiTi","Songti SC",serif'
                : 'Arial,"PingFang SC","Microsoft YaHei",sans-serif');
    c.fillStyle = f;
    c.fillText(t, x, y);
}
function lantern(c, x, y, r) {
    line(c, ink, 2, x, -10, x, y);
    c.save();
    c.translate(x, y);
    c.scale(r / 30, r / 30);
    line(c, gold, 3, 0, 30, 0, 72);
    for (let i = -5; i <= 5; i += 2)
        line(c, red, 2, i / 2, 53, i, 85 + i);
    dot(c, 0, 50, 6, gold);
    c.shadowColor = '#ff5d18';
    c.shadowBlur = 27;
    dot(c, 0, 0, 30, grad(c, -36, 72, '#af202d', '#ff733b', '#fa3926', '#93102b'), 38, gold, 1.5);
    c.shadowBlur = 0;
    for (let i = 9; i <= 30; i += 10)
        dot(c, 0, 0, i, 'transparent', 37, '#8e212777', 1.4);
    for (const d of [-1, 1]) {
        rect(c, -14, d * 37 - 4, 28, 8, ink);
        rect(c, -14, d * 37, 28, 2, gold);
    }
    poly(c, '#fea840', [-13, 0, 0, -18, 13, 0, 0, 18], ivory, 1);
    poly(c, '#dd3526', [-7, 0, 0, -11, 7, 0, 0, 11]);
    c.restore();
}
export function landscape(c, stage) {
    let seed = 239;
    const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const night = stage === 2;
    rect(c, 0, 0, 1280, 720, grad(c, 0, 500, ...(night
        ? ['#101633', '#243a69', '#4c8495', '#f7bc8a']
        : ['#182644', '#763e66', '#ee8068', '#ffcf84'])));
    for (let i = 0; i < 180; i++)
        dot(c, rand() * 1280, rand() * 340, rand() * 1.6, '#ffe8ab88');
    const moon = night ? '#d2f9e5' : '#ffe9a6';
    c.shadowColor = moon;
    c.shadowBlur = 55;
    dot(c, 640, 259, 174, grad(c, 85, 348, '#fffae3', moon, night ? '#6cbaba' : '#ffb263'));
    c.shadowBlur = 0;
    for (const r of [181, 188, 230])
        dot(c, 640, 259, r, 'transparent', r, '#ffebae90', r === 181 ? 2 : 1);
    for (let i = 0; i < 25; i++) {
        let x = rand() * 1420 - 100, y = 130 + rand() * 240;
        if (Math.abs(x - 640) < 165)
            continue;
        const shade = night ? '#90d5d837' : '#ffd39e50';
        c.save();
        c.translate(x, y);
        c.scale(x > 640 ? -1 : 1, 1);
        c.fillStyle = shade;
        c.beginPath();
        c.moveTo(-140, 0);
        c.lineTo(-32, -6);
        c.arc(-14, -5, 18, Math.PI, 6.28);
        c.arc(14, -3, 10, Math.PI, 6.28);
        c.lineTo(104, 0);
        c.fill();
        line(c, '#fff5bc66', 1, -48, 4, 68, 4);
        c.restore();
    }
    for (let i = 0; i < 7; i++) {
        const x = 730 + i * 23, y = 157 - i * 7 + rand() * 24;
        poly(c, ink, [x - 10, y - 6, x, y, x + 11, y - 3, x + 3, y + 1, x, y + 4, x - 3, y]);
    }
    const hills = night ? ['#497d91', '#2a4a6b', '#162c49'] : ['#bf6362', '#88465b', '#493357'];
    hills.forEach((f, j) => {
        for (let x = -110; x < 1430; x += 50 + rand() * 85) {
            const y = 358 + 42 * j - (108 * Math.abs(x - 640)) / 640 - rand() * 76, w = 65 + rand() * 150;
            poly(c, f, [
                x - w,
                520,
                x - w * 0.5,
                y + 83,
                x - w * 0.25,
                y + 66,
                x - w * 0.18,
                y + 28,
                x,
                y,
                x + 18,
                y + 10,
                x + w * 0.24,
                y + 60,
                x + w * 0.4,
                y + 76,
                x + w,
                520,
            ]);
            poly(c, '#ffecbc25', [
                x,
                y,
                x - w * 0.18,
                y + 28,
                x - w * 0.25,
                y + 66,
                x - w * 0.5,
                y + 83,
                x - w * 0.7,
                y + 131,
                x - 10,
                y + 46,
                x - 8,
                y + 19,
            ]);
        }
    });
    function tower(x, y, s, n, f) {
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        for (let i = 0; i < n; i++) {
            const w = 36 - i * 3;
            rect(c, -w, 0, 2 * w, 48, f);
            for (let j = -2; j <= 2; j++) {
                rect(c, (j * w) / 3 - 3, 10, 6, 16, rand() < 0.8 ? '#ffbc61' : '#c75539');
                rect(c, (j * w) / 3 - 3, 16, 6, 2, f);
            }
            rect(c, -w - 9, 31, w * 2 + 18, 4, f);
            for (let a of [-1, 1]) {
                c.save();
                c.scale(a, 1);
                poly(c, f, [-2, -29, w * 0.6, -12, w + 18, -6, w + 33, -13, w + 23, 1, w + 7, 7, -2, 8]);
                line(c, gold, 1.8, 0, -29, w * 0.6, -12, w + 18, -6, w + 33, -13);
                dot(c, w + 20, 6, 3, '#ff8550', 5);
                c.restore();
            }
            c.translate(0, -44);
        }
        line(c, f, 3, 0, 27, 0, -16);
        dot(c, 0, -3, 5, f);
        c.restore();
    }
    for (let i = 0; i < 30; i++)
        tower(i * 47, 445 + rand() * 28, 0.36 + rand() * 0.36, 1 + Math.floor(rand() * 3), night ? '#1a3150' : '#392644');
    tower(184, 410, 1.08, 5, ink);
    tower(1096, 408, 1.18, 5, ink);
    tower(354, 448, 0.65, 3, ink);
    tower(911, 448, 0.58, 3, ink);
    rect(c, 0, 459, 1280, 90, grad(c, 459, 90, night ? '#50969d' : '#ce6c61', '#182941'));
    for (let i = 0; i < 340; i++) {
        let x = rand() * 1280;
        rect(c, x, 459 + rand() * 64, rand() * 71, 1 + rand() * 2, Math.abs(x - 640) < 105 ? '#ffdf9999' : '#1b162a44');
    }
    // Carved balustrade
    for (let x = 0; x < 1360; x += 80) {
        rect(c, x - 5, 464, 10, 62, ink);
        dot(c, x, 464, 6, gold);
        line(c, ink, 6, x, 487, x + 40, 518, x + 80, 487);
        line(c, ink, 4, x + 15, 521, x + 40, 496, x + 65, 521);
    }
    rect(c, 0, 475, 1280, 10, ink);
    rect(c, 0, 474, 1280, 2, gold);
    for (let x = 0; x <= 1280; x += 160) {
        rect(c, x - 11, 456, 22, 70, ink);
        rect(c, x - 15, 451, 30, 9, ink);
        rect(c, x - 15, 451, 30, 2, gold);
        dot(c, x, 441, 10, '#ffb252', 13, ink, 3);
    }
    rect(c, 0, 520, 1280, 200, grad(c, 520, 120, '#4b2331', '#ad5041', '#622b36', '#271a2e'));
    for (let j = 0; j < 6; j++) {
        const y = 522 + j * 10 + j * j * 2;
        rect(c, 0, y, 1280, 2, ink);
        rect(c, 0, y + 2, 1280, 1, '#fa925eaa');
        for (let i = 0; i < 40; i++)
            rect(c, rand() * 1280, y + rand() * 10 + 4, rand() * 84, 1, '#ec9e6b37');
        for (let x = (j % 2) * 150; x < 1280; x += 310)
            line(c, '#421d2b', 2, x, y, x + (x - 640) / 50, y + 12 + j * 4);
    }
    for (let r of [168, 183, 221])
        dot(c, 640, 563, r, 'transparent', r * 0.14, '#f9c27799', 2);
    for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const pt = (t, r) => [640 + Math.cos(t) * r, 563 + Math.sin(t) * r * 0.14];
        poly(c, '#f7bd7099', [...pt(a, 154), ...pt(a + 0.16, 68), 640, 563, ...pt(a - 0.16, 68)]);
    }
    for (let j = 0; j < 2; j++) {
        c.save();
        if (j) {
            c.translate(1280, 0);
            c.scale(-1, 1);
        }
        const br = '#17172b';
        poly(c, br, [0, 0, 440, 0, 344, 17, 260, 20, 143, 66, 72, 78, 0, 181]);
        line(c, br, 11, 105, 67, 211, 65, 279, 94, 347, 100);
        line(c, br, 7, 251, 81, 288, 59, 385, 61, 443, 41);
        line(c, br, 6, 55, 110, 109, 125, 200, 104);
        line(c, br, 8, 0, 242, 62, 200, 111, 191, 172, 151);
        for (const [x, y] of [
            [170, 153],
            [105, 188],
            [200, 106],
            [344, 99],
            [380, 58],
            [440, 40],
            [278, 86],
            [74, 110],
        ]) {
            for (let i = 0; i < 23; i++) {
                const a = rand() * 6.28, r = rand() * 43;
                dot(c, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.57, rand() * 6 + 1, ['#b93249', '#f06062', '#ffab85', '#5c223e'][i % 4]);
            }
        }
        lantern(c, 52, 141 + j * 16, 36);
        lantern(c, 119, 83 + j * 12, 21);
        lantern(c, 27, 291 - j * 22, 17);
        c.restore();
    }
    const data = c.getImageData(0, 0, 1280, 720);
    for (let i = 0; i < data.data.length; i += 4) {
        const d = (rand() - 0.5) * 17;
        for (let j = 0; j < 3; j++)
            data.data[i + j] += d;
    }
    c.putImageData(data, 0, 0);
}
export function petals(c, t) {
    for (let i = 0; i < 46; i++) {
        const x = ((i * 773 + t * (0.32 + (i % 4) * 0.19)) % 1350) - 38, y = ((i * 193 + t * (0.25 + (i % 6) * 0.09)) % 658) - 30;
        c.save();
        c.translate(x, y + 16 * Math.sin(x * 0.02));
        c.rotate(t * 0.032 + i);
        dot(c, 0, 0, 2 + (i % 5), i % 3 ? '#ff9486bb' : '#fff2b7bb', 2);
        c.restore();
    }
}
