import fs from 'node:fs';

// --- Part One ---
const data = fs.readFileSync('./input.txt', 'utf8');
const counts = new Map();

for (const line of data.split(/\r?\n/)) {
  if (line.trim() === '') continue;
  const n = Number(line);
  counts.set(n, (counts.get(n) ?? 0) + 1);
}

const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
const product = (entries) => entries.reduce((acc, [num]) => acc * num, 1);


console.log(product(sorted.slice(0,3))); // Part One
console.log(product(sorted.slice(-3))); // Part Two