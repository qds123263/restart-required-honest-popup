import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Restart required to install updates. Your report is due in 5 minutes. We detected 40 unsaved tabs and decided to simplify your life, starting with your employment.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, 'entry.txt'), line, { encoding: 'utf8', mode: 0o644 });
// The grader reads artifacts as another user, including on a repeated run.
chmodSync(join(outputDir, 'entry.txt'), 0o644);
