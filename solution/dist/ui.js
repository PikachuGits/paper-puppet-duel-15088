import { line, poly, rect, grad, ink, gold, ivory, mint, red, label, petals } from './art.js';
import { frames } from './rules.js';
function plate(c, x, y, w, h, f, edge = gold, r = 9) {
    poly(c, f, [
        x + r,
        y,
        x + w - r,
        y,
        x + w,
        y + r,
        x + w,
        y + h - r,
        x + w - r,
        y + h,
        x + r,
        y + h,
        x,
        y + h - r,
        x,
        y + r,
    ], edge, 1.6);
}
function banner(c, t, y) {
    plate(c, 477, y - 31, 326, 62, '#7d1926', ink, 16);
    plate(c, 481, y - 30, 318, 54, red, gold, 14);
    for (let x of [510, 770])
        poly(c, gold, [x - 6, y - 3, x, y - 10, x + 6, y - 3, x, y + 4]);
    label(c, t, 640, y - 3, 25, ivory);
}
function controls(c) {
    rect(c, 0, 634, 1280, 86, '#0d1627');
    rect(c, 0, 634, 1280, 2, gold);
    rect(c, 0, 640, 1280, 1, '#644533');
    for (const [x, key, txt] of [
        [46, 'A D', '移动'],
        [210, 'W', '跳跃'],
        [341, 'J', '出刀 −4'],
        [511, 'K', '按住格挡 +2'],
        [743, 'L', '后撤'],
        [895, 'P', '暂停'],
        [1037, 'R', '重新挑战'],
    ]) {
        const w = key.length > 1 ? 65 : 35;
        plate(c, x, 660, w, 35, '#252e40', gold, 5);
        label(c, key, x + w / 2, 679, 21, gold);
        label(c, txt, x + w + 12, 679, 20, ivory, 'left');
    }
}
function hud(c, d) {
    const { p, e, stage } = d;
    for (const side of [0, 1]) {
        const a = side ? e : p, f = side ? '#ff7058' : mint;
        c.save();
        if (side) {
            c.translate(1280, 0);
            c.scale(-1, 1);
        }
        poly(c, '#091328ec', [0, 0, 577, 0, 554, 84, 49, 84, 0, 106]);
        poly(c, ink, [42, 43, 561, 43, 550, 79, 42, 79], gold, 2);
        const w = (501 * a.hp) / a.max;
        if (w > 0) {
            rect(c, 49, 50, w, 22, grad(c, 50, 22, ivory, f, f));
            rect(c, 49, 64, w, 8, '#17172b2e');
        }
        for (let i = 1; i < 10; i++)
            line(c, '#0f192b55', 2, 49 + i * 50, 50, 49 + i * 50, 72);
        c.restore();
        label(c, side ? (stage === 1 ? '玄鸦  /  守桥人' : '金狴  /  擂主') : '赤狐  /  玩家', side ? 1231 : 49, 24, 23, ivory, side ? 'right' : 'left', true);
        label(c, a.hp + ' / ' + a.max, side ? 731 : 549, 25, 20, f, side ? 'left' : 'right');
    }
    plate(c, 45, 87, 310, 42, ink, '#8b6245');
    label(c, '体力', 80, 108, 17);
    for (let i = 0; i < 6; i++) {
        const x = 112 + i * 33;
        poly(c, i * 2 < p.stamina ? gold : '#343349', [x, 116, x + 5, 99, x + 33, 99, x + 28, 116], '#ba874a');
    }
    label(c, String(p.stamina), 330, 108, 20, gold);
    plate(c, 965, 87, 270, 42, ink, '#8b6245');
    label(c, stage === 1 ? '壹  ·  霞桥' : '贰  ·  月阁', 984, 108, 18, gold, 'left');
    label(c, '分数  ' + d.score, 1218, 108, 18, ivory, 'right');
    plate(c, 582, 7, 116, 85, ink, gold, 21);
    label(c, '倒 计 时', 640, 26, 14, gold);
    label(c, String(Math.ceil((3600 - d.f) / 60)).padStart(2, '0'), 640, 61, 42, d.f >= 3000 ? '#ff6854' : ivory);
    if (d.combo > 1) {
        plate(c, 46, 147, 158, 53, '#931f2d');
        label(c, d.combo + ' 连击', 125, 175, 29, ivory, 'center', true);
        rect(c, 56, 193, 138 * (1 - (d.f - d.last) / 84), 3, ivory);
    }
    const m = e.pose;
    if (((m === 'strike' || m === 'heavy') && e.t < frames[m].first) || m === 'guard') {
        const heavy = m === 'heavy', x = e.x, y = 207;
        plate(c, x - 76, y - 20, 152, 40, m === 'guard' ? ink : heavy ? '#912444' : '#b13226');
        label(c, m === 'guard' ? '格 挡' : heavy ? '霸体重斩 !' : '斩 击 !', x, y, 21);
        if (m !== 'guard')
            rect(c, x - 67, y + 13, (134 * e.t) / frames[m].first, 4, ivory);
    }
    if (!p.y && (d.warning || (p.stamina < 4 && p.pose === 'idle'))) {
        plate(c, p.x - 89, 286, 178, 34, ink);
        label(c, '按住 K 恢复体力', p.x, 303, 17, gold);
    }
    if (p.pose === 'guard' || p.lock) {
        const x = p.x;
        plate(c, x - 64, 581, 128, 35, ink, p.pose === 'guard' ? mint : gold);
        label(c, p.pose === 'guard' ? '格挡中' : '后撤 ' + (p.lock / 60).toFixed(1) + 's', x, 599, 17);
    }
    if (d.f < 120 && p.x < 332) {
        plate(c, 405, 578, 470, 42, ink);
        label(c, stage === 1
            ? '清空对手气血  ·  连续命中得分  ·  超时判负'
            : '重斩无法打断  ·  用 L 后撤或按住 K 减伤', 640, 599, 19);
    }
}
export function overlay(c, d, t, muted) {
    c.clearRect(0, 0, 1280, 720);
    petals(c, t);
    if (d.mode === 'title') {
        plate(c, 526, 103, 228, 40, '#722031');
        label(c, '灯  影  擂  台    /    双  关', 640, 124, 18);
        c.save();
        c.translate(640, 238);
        c.rotate(-0.045);
        for (let i = 0; i < 4; i++) {
            const x = (i - 1.5) * 125;
            c.save();
            c.translate(x, i % 2 ? 7 : -5);
            c.rotate(i % 2 ? 0.05 : -0.05);
            c.shadowColor = ivory;
            c.shadowBlur = 8;
            label(c, '纸偶比武'[i], 0, 5, 125, gold, 'center', true);
            label(c, '纸偶比武'[i], 0, 0, 125, ink, 'center', true);
            c.restore();
        }
        plate(c, 255, 3, 39, 69, '#ac2522', ivory, 4);
        label(c, '比', 274, 23, 25, ivory, 'center', true);
        label(c, '武', 274, 52, 25, ivory, 'center', true);
        c.restore();
        plate(c, 422, 327, 436, 48, ink);
        label(c, '一刀耗四点  ·  格挡回两点  ·  连击夺高分', 640, 352, 20);
        banner(c, '回车   /   开始比武', 462);
        plate(c, 404, 578, 472, 40, ink, '#9d6747');
        label(c, '每关限时 60 秒   ·   先击败玄鸦，再挑战金狴', 640, 599, 18);
    }
    else {
        hud(c, d);
        for (const z of d.effects) {
            const u = d.f - z.at;
            c.save();
            c.translate(z.x, z.y);
            if (z.kind !== 'charge' && u < 13)
                for (let i = 0; i < 12; i++) {
                    c.rotate(Math.PI / 6);
                    const r = 15 + u * (4 + (i % 3));
                    poly(c, i % 2 ? ivory : z.kind === 'hit' ? '#ff763d' : mint, [
                        r,
                        -4,
                        r + 55 - u * 3,
                        0,
                        r,
                        4,
                    ]);
                }
            c.globalAlpha = Math.min(1, (38 - u) / 10);
            const y = z.kind === 'charge' ? 32 - u : -150 - u * 1.36;
            plate(c, -51, y - 17, 102, 34, z.kind === 'hit' ? '#a3222c' : ink, z.kind === 'charge' ? mint : gold);
            label(c, z.label, 0, y, 20, z.kind === 'charge' ? mint : ivory);
            c.restore();
        }
        if (d.mode !== 'play') {
            const pause = d.mode === 'pause', pass = d.mode === 'clear', loss = d.mode === 'loss';
            rect(c, 0, 0, 1280, 635, '#070e2188');
            plate(c, 340, 141, 600, 381, '#0e192bf9', gold, 28);
            plate(c, 350, 151, 580, 361, 'transparent', '#84563a', 24);
            label(c, '纸 偶 比 武    /    ' + (d.stage === 1 ? '霞 桥' : '月 阁'), 640, 190, 20, gold);
            label(c, pause
                ? '暂 歇'
                : pass
                    ? '首 战 告 捷'
                    : loss
                        ? d.p.hp
                            ? '时 限 已 至'
                            : '惜 败'
                        : '双 关 告 捷', 640, 259, 59, ivory, 'center', true);
            label(c, '得分   ' + d.score + '       最佳连击   ' + d.peak + '       气血   ' + d.p.hp, 640, 329, 23, gold);
            label(c, pause
                ? '按 P 继续，按 R 从第一关重开'
                : pass
                    ? '下一关将回满气血。金狴重斩有霸体，注意后撤。'
                    : loss
                        ? '按住 K 回体，抓住对手收招时出刀。'
                        : '霞桥与月阁皆已攻下，试试刷新连击纪录！', 640, 380, 19);
            banner(c, pause ? '回车   /   继续' : pass ? '回车   /   挑战金狴' : '回车   /   再战一局', 454);
        }
    }
    controls(c);
    if (d.mode !== 'title') {
        plate(c, 576, 103, 128, 31, ink, '#aa7857', 6);
        label(c, muted ? 'M   音效关' : 'M   音效开', 640, 119, 16, gold);
    }
}
