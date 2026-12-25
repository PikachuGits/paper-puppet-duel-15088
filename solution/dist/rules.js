export const seed = 15088;
export const frames = {
    cut: { first: 7, last: 10, end: 21, reach: 150, damage: 12 },
    strike: { first: 31, last: 35, end: 64, reach: 164, damage: 14 },
    heavy: { first: 43, last: 49, end: 86, reach: 202, damage: 24 },
};
export class Fighter {
    x;
    hp;
    dir;
    max;
    y = 0;
    vy = 0;
    pose = 'idle';
    t = 0;
    spent = false;
    inv = 0;
    flash = 0;
    stamina = 6;
    lock = 0;
    constructor(x, hp, dir, max = hp) {
        this.x = x;
        this.hp = hp;
        this.dir = dir;
        this.max = max;
    }
    set(p) {
        this.pose = p;
        this.t = 0;
        this.spent = false;
    }
}
export function overlaps(a, b, r) {
    // Hit region extends from the torso to the tip. Hurt region spans 68 x 166.
    const dx = (b.x - a.x) * a.dir;
    return dx >= -34 && dx <= r + 34 && a.y + 58 <= b.y + 166 && a.y + 135 >= b.y;
}
function mobile(a) {
    return a.pose === 'idle' || a.pose === 'walk' || a.pose === 'guard';
}
export class Duel {
    mode = 'title';
    stage = 1;
    f = 0;
    score = 0;
    combo = 0;
    peak = 0;
    last = -100;
    rng = seed;
    p = new Fighter(296, 100, 1);
    e = new Fighter(984, 72, -1);
    effects = [];
    wait = 35;
    moves = 0;
    buffer = 0;
    warning = 0;
    shake = 0;
    reset(stage = 1) {
        const { score, peak } = this;
        Object.assign(this, new Duel());
        this.mode = 'play';
        if (stage === 2) {
            this.stage = 2;
            this.score = score;
            this.peak = peak;
            this.e = new Fighter(984, 120, -1);
            this.wait = 18;
        }
    }
    random() {
        this.rng = (Math.imul(this.rng, 1664525) + 1013904223) >>> 0;
        return this.rng / 4294967296;
    }
    fx(a, kind, label) {
        this.effects.push({ x: a.x, y: 462 - a.y, kind, at: this.f, label });
    }
    tick(k = {}) {
        if (k.restart && this.mode !== 'title')
            return this.reset();
        if (k.pause) {
            if (this.mode === 'pause')
                this.mode = 'play';
            else if (this.mode === 'play')
                this.mode = 'pause';
            return;
        }
        if (this.mode !== 'play') {
            if (k.start) {
                if (this.mode === 'pause')
                    this.mode = 'play';
                else
                    this.reset(this.mode === 'clear' ? 2 : 1);
            }
            return;
        }
        this.f++;
        this.effects = this.effects.filter((z) => this.f - z.at < 38);
        if (this.shake)
            this.shake--;
        if (this.f - this.last > 84)
            this.combo = 0;
        if (this.warning)
            this.warning--;
        const { p, e } = this;
        for (const a of [p, e]) {
            if (a.inv)
                a.inv--;
            if (a.flash)
                a.flash--;
            if (a.lock)
                a.lock--;
            const m = a.pose;
            const end = m === 'cut' || m === 'strike' || m === 'heavy'
                ? frames[m].end
                : m === 'hurt'
                    ? 16
                    : m === 'dodge'
                        ? 19
                        : Infinity;
            if (a.t >= end)
                a.set('idle');
            if (mobile(a))
                a.dir = a === p ? (p.x < e.x ? 1 : -1) : p.x < e.x ? -1 : 1;
        }
        if (k.cut)
            this.buffer = 6;
        else if (this.buffer)
            this.buffer--;
        if (mobile(p)) {
            if (k.dodge && !p.lock && !p.y) {
                p.set('dodge');
                p.inv = 13;
                p.lock = 52;
                this.buffer = 0;
            }
            else if (this.buffer && p.stamina >= 4) {
                p.set('cut');
                p.stamina -= 4;
                this.buffer = 0;
                this.warning = 0;
            }
            else if (k.guard && !p.y) {
                if (p.pose !== 'guard')
                    p.set('guard');
                if ((p.t + 1) % 18 === 0 && p.stamina < 12) {
                    p.stamina += 2;
                    this.fx(p, 'charge', '体力 +2');
                    this.warning = 0;
                }
            }
            else {
                if (this.buffer) {
                    this.warning = 42;
                    this.buffer = 0;
                }
                if (k.jump && !p.y)
                    p.vy = 16;
                const dx = Number(!!k.right) - Number(!!k.left);
                p.x += dx * 5;
                p.pose = dx ? 'walk' : 'idle';
            }
        }
        if (p.vy || p.y) {
            p.y = Math.max(0, p.y + p.vy);
            p.vy -= 0.85;
            if (!p.y)
                p.vy = 0;
        }
        this.ai();
        for (const a of [p, e]) {
            a.t++;
            if (a.pose === 'dodge' && a.t <= 13)
                a.x -= a.dir * 9;
            if (a.pose === 'cut' && a.t >= 4 && a.t <= 8)
                a.x += a.dir * 6;
            if ((a.pose === 'strike' || a.pose === 'heavy') &&
                a.t > frames[a.pose].first - 5 &&
                a.t <= frames[a.pose].first)
                a.x += a.dir * 6;
            a.x = Math.max(90, Math.min(1190, a.x));
        }
        if (Math.abs(p.x - e.x) < 98 && p.y < 155) {
            const left = p.x < e.x ? p : e, right = left === p ? e : p;
            left.x = Math.max(90, Math.min(1092, (left.x + right.x) / 2 - 49));
            right.x = left.x + 98;
        }
        this.hit(p, e);
        if (e.hp)
            this.hit(e, p);
        if (!p.hp || !e.hp || this.f >= 3600) {
            this.mode = e.hp ? 'loss' : this.stage === 1 ? 'clear' : 'win';
            if (!e.hp)
                this.score += p.hp * 5;
            if (!e.hp)
                e.set('down');
            if (!p.hp)
                p.set('down');
        }
    }
    ai() {
        const { p, e } = this;
        if (!mobile(e))
            return;
        const gap = Math.abs(e.x - p.x);
        if (e.pose === 'guard' && e.t < (this.stage === 2 ? 36 : 26))
            return;
        if (e.pose === 'guard')
            e.set('idle');
        if (this.wait > 0) {
            this.wait--;
            e.pose = 'idle';
            return;
        }
        if (gap > 154) {
            e.pose = 'walk';
            e.x += e.dir * (this.stage === 2 ? 4.1 : 3.1);
            return;
        }
        this.moves++;
        const n = this.random();
        if (this.stage === 2 && (this.moves % 3 === 1 || n < 0.23))
            e.set('heavy');
        else if (this.moves % 3 === 0 && n < 0.76) {
            e.set('guard');
            return;
        }
        else
            e.set('strike');
        this.wait = Math.floor(n * 12) + (this.stage === 2 ? 3 : 14);
    }
    hit(a, b) {
        const m = a.pose;
        if (m !== 'cut' && m !== 'strike' && m !== 'heavy')
            return;
        const row = frames[m];
        if (a.spent || a.t < row.first || a.t > row.last || b.inv || !overlaps(a, b, row.reach))
            return;
        a.spent = true;
        const block = b.pose === 'guard', armor = b.pose === 'heavy' && b.t <= 49;
        const damage = block ? (m === 'heavy' ? 6 : 2) : row.damage;
        b.hp = Math.max(0, b.hp - damage);
        this.fx(b, block ? 'block' : 'hit', (block ? '挡 ' : '') + '−' + damage);
        this.shake = block ? 2 : m === 'heavy' ? 9 : 5;
        b.flash = 5;
        b.x = Math.min(1190, Math.max(90, b.x + a.dir * (block ? 8 : armor ? 3 : 25)));
        if (block)
            return;
        if (a === this.p) {
            this.last = this.f;
            this.combo++;
            this.score += 100 * this.combo;
            this.peak = Math.max(this.peak, this.combo);
        }
        else {
            this.combo = 0;
            this.buffer = 0;
        }
        if (!armor) {
            b.set('hurt');
            b.inv = 13;
        }
    }
}
