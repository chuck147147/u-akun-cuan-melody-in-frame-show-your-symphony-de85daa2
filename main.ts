import { copyFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

// Deliver the finished artwork without re-encoding or changing its bytes.
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
await mkdir(destination, { recursive: true });
await copyFile(new URL('./entry.png', import.meta.url), resolve(destination, 'entry.png'));
