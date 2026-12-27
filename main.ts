const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = "It's Monday. I've brewed my first cup nine times. You people keep catching it in mugs.\n";
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry);
process.stdout.write(entry);
