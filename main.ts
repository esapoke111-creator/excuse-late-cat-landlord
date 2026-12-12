import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'I left on time, then my cat sat on my shoes and stared at me like a tiny landlord collecting rent. You do not rush a landlord.';

if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${[...line].length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
