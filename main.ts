import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const prediction = "$52.47 — Dec 6's $56.57 floor gives way; SOL's 18.6% weekly slide feeds a liquidation flush.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const length = [...prediction].length;
  if (length < 1 || length > 180 || !prediction.trim()) {
    throw new Error('Prediction must contain 1–180 code points and non-whitespace text.');
  }
  if (/[\r\n\u2028\u2029]/u.test(prediction)) {
    throw new Error('Prediction must occupy exactly one line.');
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), prediction, 'utf8');
} catch (error) {
  console.error(`Entry generation failed for ${join(outputDir, 'entry.txt')}:`, error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
