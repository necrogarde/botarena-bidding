import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The runner supplies exactly one .in file. Sorting makes the selection explicit
// and deterministic even if a local directory accidentally contains more.
const inputFiles = readdirSync(inputDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.in'))
  .map((entry) => entry.name)
  .sort();

if (inputFiles.length !== 1) {
  throw new Error(`expected exactly one .in file in ${inputDir}, found ${inputFiles.length}`);
}

const inputName = inputFiles[0];
const source = readFileSync(join(inputDir, inputName), 'utf8');
const lines = source.split('\n');
const momentCount = Number(lines[0]);
const answers = new Array(momentCount);

for (let i = 0; i < momentCount; i += 1) {
  const [orderText, sizeText, ceilingText, remainingText, seatText] = lines[i + 1].split(' ');
  const order = Number(orderText);
  const size = Number(sizeText);
  const ceiling = Number(ceilingText);
  const remaining = Number(remainingText);
  const seat = Number(seatText);

  const cost = 3 * size;

  // There is no legal bid when the cost floor reaches the ceiling or when the
  // order cannot fit in the capacity still available.
  if (cost >= ceiling || size > remaining) {
    answers[i] = 'pass';
    continue;
  }

  const surplus = ceiling - cost;
  const sizePressure = (size - 1) / 4;
  const scarcity = Math.max(0, Math.min(1, (6 - remaining) / 6));
  const turnPressure = (order % 3) - 1;
  const seatPressure = seat === 2 ? 1 : 0;

  // Bid a variable share of the legal headroom. Larger orders, scarce
  // capacity, the second seat, and later turns justify a little more urgency.
  const share = 0.30
    + 0.18 * sizePressure
    + 0.22 * scarcity
    + 0.04 * seatPressure
    + 0.015 * turnPressure;
  const premium = Math.max(1, Math.min(surplus, Math.round(surplus * share)));

  answers[i] = String(cost + premium);
}

mkdirSync(outputDir, { recursive: true });
const outputName = inputName.replace(/\.in$/, '.out');
writeFileSync(join(outputDir, outputName), `${answers.join('\n')}\n`, 'utf8');
