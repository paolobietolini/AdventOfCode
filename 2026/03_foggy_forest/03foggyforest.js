import fs from 'node:fs';

// Read the grid: one string per row. '#' marks a tree.
const R = fs.readFileSync('./03_foggy_forest/input.txt', 'utf8').trim().split(/\r?\n/);
const ROWS_LEN = R.length;

// True if (i, j) is a tree. Out-of-bounds coordinates (negative, or past
// the edge) read as undefined, so they return false instead of throwing.
const isTree = (i, j) => R[i]?.[j] === '#';

// Collect every tree as [row, col]. Scanning row by row, left to right,
// leaves the list in reading order: any later tree is either on a lower
// row, or on the same row further to the right.
const trees = [];
for (let i = 0; i < ROWS_LEN; i++) {
  for (let j = 0; j < R[i].length; j++) {
    if (isTree(i, j)) trees.push([i, j]);
  }
}

let part1 = 0; // axis-aligned squares only
let part2 = 0; // all squares, including tilted ones

// Treat every pair of trees (A, B) as one side of a possible square.
// Pairing each tree only with trees after it in the list means each
// unordered pair is checked once.
for (let t = 0; t < trees.length; t++) {
  const [i, j] = trees[t]; // tree A

  for (let n = t + 1; n < trees.length; n++) {
    const [ni, nj] = trees[n]; // tree B

    // Side vector A -> B. Because of reading order, dr is always >= 0.
    const dr = ni - i;
    const dc = nj - j;

    // Only keep sides that point to the right (dc > 0). Every square has
    // exactly one pair of parallel sides pointing this way, and the square
    // lies on the checked side of only one of them, so each square is
    // counted exactly once.
    if (dc <= 0) continue;

    // Part 1: axis-aligned squares.
    // B is never above A, so ni <= i really means ni === i: A and B are on
    // the same row and form a horizontal top edge of length dc.
    // The square is complete if both corners dc rows below are trees:
    //
    //   A ---- B
    //   |      |
    //   C ---- D     C = (i + dc, j), D = (ni + dc, nj)
    if (dr === 0 && isTree(i + dc, j) && isTree(ni + dc, nj)) part1++;

    // Part 2: any square, tilted or not.
    // Turning the side vector (dr, dc) 90° clockwise gives (dc, -dr).
    // Adding that to A and to B gives the other two corners.
    // When dr === 0 this is the same check as Part 1, so Part 2's count
    // includes all of Part 1's squares.
    if (isTree(i + dc, j - dr) && isTree(ni + dc, nj - dr)) part2++;
  }
}

console.log(part1, part2);