import { copyFileSync } from 'node:fs';
copyFileSync('node_modules/phaser/dist/phaser.min.js', 'dist/phaser.min.js');
copyFileSync('index.html', 'dist/index.html');
copyFileSync('node_modules/phaser/LICENSE.md', 'dist/phaser-MIT.txt');
copyFileSync('node_modules/eventemitter3/LICENSE', 'dist/eventemitter3-MIT.txt');
