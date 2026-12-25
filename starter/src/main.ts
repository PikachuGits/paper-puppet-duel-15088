import { landscape, petals, rect, label, ink, gold } from './art.js';
import { puppet } from './puppet.js';

// 可运行素材工作台。接入输入数据后，请把战斗判定放入独立的固定步长模块。
class Workshop extends Phaser.Scene {
  frame = 0;
  stage = 1;
  bank = 0;
  draw!: () => void;
  create() {
    for (const stage of [1, 2]) {
      const canvas = this.textures.createCanvas('stage' + stage, 1280, 720)!;
      landscape(canvas.context, stage);
    }
    const background = this.add.image(0, 0, 'stage1').setOrigin(0);
    const layer = this.textures.createCanvas('actors', 1280, 720)!;
    this.add.sprite(0, 0, 'actors').setOrigin(0);
    const keys = this.input.keyboard!.addKeys('A,D,SPACE') as Record<string, Phaser.Input.Keyboard.Key>;
    let x = 300;
    Object.assign(window, { workshop: () => ({ frame: this.frame, x, stage: this.stage }) });
    const seen = new WeakSet<KeyboardEvent>();
    this.input.keyboard!.on('keydown-SPACE', (e: KeyboardEvent) => {
      if (!seen.has(e) && !e.repeat) {
        seen.add(e);
        this.stage = 3 - this.stage;
        background.setTexture('stage' + this.stage);
      }
    });
    this.draw = () => {
      this.frame++;
      const dx = Number(keys.D.isDown) - Number(keys.A.isDown);
      x = Phaser.Math.Clamp(x + dx * 5, 100, 800);
      const c = layer.context;
      c.clearRect(0, 0, 1280, 720);
      petals(c, this.frame);
      for (const side of [0, 1]) {
        c.save();
        c.translate(side ? 990 : x, 562);
        c.scale(side ? -1 : 1, 1);
        puppet(
          c,
          { pose: dx && !side ? 'walk' : 'idle', y: 0, flash: 0, t: this.frame },
          side ? this.stage : 0,
          this.frame,
        );
        c.restore();
      }
      rect(c, 0, 630, 1280, 90, ink);
      label(c, '纸偶比武   /   素材工作台', 310, 676, 31, gold, 'center', true);
      label(c, 'A D  移动赤狐       空格  切换场景与对手', 878, 676, 23);
    };
    this.draw();
  }
  update(_: number, dt: number) {
    this.bank += Math.min(dt, 100);
    while (this.bank >= 1000 / 60) {
      this.draw();
      this.bank -= 1000 / 60;
    }
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  width: 1280,
  height: 720,
  scene: Workshop,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  audio: { noAudio: true },
  banner: false,
});
