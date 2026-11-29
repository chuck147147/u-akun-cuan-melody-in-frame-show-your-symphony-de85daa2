import { copyFile, mkdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

// Deliver the finished artwork without re-encoding or changing its bytes.
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
await mkdir(destination, { recursive: true });
const delivered = resolve(destination, 'entry.png');
await copyFile(new URL('./entry.png', import.meta.url), delivered);

// Integrity check: the delivered file must exist, be non-empty and match
// the source byte-for-byte in size, otherwise the entry would silently
// ship nothing — or a truncated image.
const { size } = await stat(delivered).catch(() => ({ size: 0 }));
if (size <= 0) {
  throw new Error(
    `entry.png was not delivered to ${delivered}: the copied file is missing or empty.`
  );
}
const { size: sourceSize } = await stat(new URL('./entry.png', import.meta.url));
if (size !== sourceSize) {
  throw new Error(
    `entry.png copy is incomplete: delivered ${size} of ${sourceSize} bytes to ${delivered}.`
  );
}
console.log(`${delivered} (${size} bytes)`);
