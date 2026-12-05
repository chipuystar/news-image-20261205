// News-image entry for Saturday 5 December 2026.
// The front page is entry.png beside this file (generated in-session);
// this program copies it, unchanged, to the output directory.
// Output is a whole 1024x1024 PNG of 564,950 bytes, inside the gate limits.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
