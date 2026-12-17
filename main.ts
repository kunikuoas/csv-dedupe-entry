// Writes the judged entry text: one short Node program (main.mjs) that
// deduplicates CSV rows. The program itself is the entry; this file only
// places it at /output/entry.txt.
import { writeFileSync, mkdirSync } from 'node:fs';

const program = `import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Deduplicate a CSV file: header once, exact duplicate data rows removed,
// first occurrence and original order kept, rows compared as whole lines.
const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
if (lines[lines.length - 1] === '') lines.pop(); // final newline
if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop(); // trailing empty line

const seen = new Set();
const out = [lines[0]]; // header, printed once unchanged
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    out.push(row);
  }
}
writeFileSync('/output/' + name.slice(0, -3) + '.out', out.join('\\n') + '\\n');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
