import fs from 'node:fs';

const R = fs.readFileSync('./input.txt', 'utf8').trim().split(/\r?\n/);
const H = R.length;
const isTree = (r, c) => R[r]?.[c] === '#';

const trees = [];
for (let i = 0; i < H; i++)
  for (let j = 0; j < R[i].length; j++)
    if (R[i][j] === '#') trees.push([i, j]);

let part1 = 0, part2 = 0;

for (let a = 0; a < trees.length; a++) {
  const [i, j] = trees[a];
  for (let b = a + 1; b < trees.length; b++) {
    const [i2, j2] = trees[b];
    const dr = i2 - i;
    if (dr > j) break;      // corner (i + dc, j - dr) would fall off the left edge
    const dc = j2 - j;
    if (dc <= 0) continue;  // only edges pointing right (flat or downward)
    if (isTree(i + dc, j - dr) && isTree(i2 + dc, j2 - dr)) {
      part2++;
      if (dr === 0) part1++;
    }
  }
}

console.log(part1, part2);