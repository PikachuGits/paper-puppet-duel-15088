import { Duel } from './rules.js';
import { landscape, dot } from './art.js';
import { puppet } from './puppet.js';
import { overlay } from './ui.js';
const manual = location.search === '?step';
const map = {
    KeyA: 'left',
    KeyD: 'right',
    KeyW: 'jump',
    KeyJ: 'cut',
    KeyK: 'guard',
    KeyL: 'dodge',
    KeyP: 'pause',
    KeyR: 'restart',
    Enter: 'start',
};
class Arena extends Phaser.Scene {
    d = new Duel();
    timeBank = 0;
    clock = 0;
    held = {};
    pressed = {};
    draw;
    muted = false;
    audio;
    beep(freq, life = 0.12) {
        const q = this.audio;
        if (!q || this.muted)
            return;
        const o = q.createOscillator(), v = q.createGain();
        o.type = 'triangle';
        o.frequency.value = freq;
        o.frequency.exponentialRampToValueAtTime(freq * 0.23, q.currentTime + life);
        v.gain.value = 0.19;
        v.gain.exponentialRampToValueAtTime(0.001, q.currentTime + life);
        o.connect(v);
        v.connect(q.destination);
        o.start();
        o.stop(q.currentTime + life);
    }
    create() {
        const tex = (name, w = 1280, h = 720) => this.textures.createCanvas(name, w, h);
        for (const i of [1, 2])
            landscape(tex('set' + i).context, i);
        const back = this.add.image(0, 0, 'set1').setOrigin(0);
        const floor = tex('shade');
        this.add.image(0, 0, 'shade').setOrigin(0);
        const actors = [0, 1].map((i) => {
            const key = 'body' + i, b = tex(key, 560, 420);
            const sprite = this.add.sprite(0, 0, key).setOrigin(0.5, 320 / 420);
            return { b, sprite };
        });
        const ui = tex('ui');
        this.add.image(0, 0, 'ui').setOrigin(0).setDepth(4);
        this.draw = () => {
            const d = this.d;
            back.setTexture('set' + d.stage);
            const offset = d.mode === 'play' ? Math.sin(d.f * 7) * d.shake : 0;
            floor.context.clearRect(0, 0, 1280, 720);
            actors.forEach(({ b, sprite }, i) => {
                const a = i ? d.e : d.p;
                dot(floor.context, a.x, 563, 85 - a.y * 0.16, '#1b122a99', 10);
                sprite
                    .setDepth(a.pose === 'cut' ? 3 : i + 1)
                    .setPosition(a.x + offset, 562 - a.y)
                    .setFlipX(a.dir < 0);
                const c = b.context;
                c.clearRect(0, 0, 560, 420);
                c.save();
                c.translate(280, 320);
                puppet(c, a, i ? d.stage : 0, this.clock);
                c.restore();
            });
            overlay(ui.context, d, this.clock, this.muted);
        };
        const wake = () => {
            if (!this.audio && !manual && window.AudioContext)
                this.audio = new AudioContext();
        };
        // Phaser may revisit the same native events until postUpdate.
        const seen = new WeakSet();
        this.input
            .keyboard.on('keydown', (e) => {
            if (e.repeat || seen.has(e))
                return;
            seen.add(e);
            wake();
            if (e.code === 'KeyM')
                this.muted = !this.muted;
            const key = map[e.code];
            if (!key)
                return;
            this.pressed[key] = true;
            if (['left', 'right', 'guard'].includes(key))
                this.held[key] = true;
        })
            .on('keyup', (e) => {
            if (seen.has(e))
                return;
            seen.add(e);
            const key = map[e.code];
            if (key)
                delete this.held[key];
        });
        this.input.on('pointerdown', (p) => {
            if (this.d.mode !== 'play' && p.x > 475 && p.x < 805 && p.y > 419 && p.y < 495) {
                wake();
                this.pressed.start = true;
            }
        });
        this.game.events.on(Phaser.Core.Events.BLUR, () => {
            this.held = {};
            this.pressed = {};
            if (!manual && this.d.mode === 'play')
                this.d.tick({ pause: true });
        });
        const api = {
            read: () => structuredClone(this.d),
            step: (n) => {
                while (n-- > 0)
                    this.advance();
                this.draw();
            },
        };
        Object.assign(window, { arena: manual ? api : { read: api.read } });
        this.draw();
    }
    advance() {
        const d = this.d, old = d.mode;
        d.tick({ ...this.held, ...this.pressed });
        this.pressed = {};
        if (d.mode === 'title' || d.mode === 'play')
            this.clock++;
        if (d.mode !== old)
            this.beep(d.mode === 'loss' ? 155 : 690, 0.3);
        else if (d.mode === 'play') {
            if (d.p.pose === 'cut' && d.p.t === 3)
                this.beep(380);
            if (d.p.pose === 'dodge' && d.p.t === 1)
                this.beep(260);
            for (const z of d.effects)
                if (z.at === d.f)
                    this.beep(z.kind === 'charge' ? 980 : z.kind === 'hit' ? 145 : 540, 0.18);
        }
    }
    update(_, ms) {
        if (manual)
            return;
        this.timeBank += Math.min(ms, 100);
        while (this.timeBank >= 1000 / 60) {
            this.advance();
            this.timeBank -= 1000 / 60;
        }
        this.draw();
    }
}
new Phaser.Game({
    type: Phaser.CANVAS,
    width: 1280,
    height: 720,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: Arena,
    audio: { noAudio: true },
    banner: false,
});
