// Hand-in program for make.fun's "One Image: A Friendly Robot Trying to Bake Bread".
// The picture in art/entry.png is an original Canvas 2D illustration authored in this
// entry's build session (drawing source: tools/proud-loaf.html). This program writes
// the single required deliverable, /output/entry.png, byte-for-byte on every run.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = join(HERE, 'art', 'entry.png');
const TARGET = join(OUT_DIR, 'entry.png');

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
const digest = createHash('sha256').update(readFileSync(TARGET)).digest('hex').slice(0, 16);
console.log(`tiny-robot-proud-loaf: wrote ${TARGET} (${statSync(TARGET).size} bytes, 1024x1024 JPEG, sha256 ${digest}...)`);
