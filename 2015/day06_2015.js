// TODO coordinate compression
import { readFileSync } from 'node:fs';
const input = readFileSync('./input_day06.txt', { encoding: 'utf-8' }).trim().split('\n');
const GRID_LEN = 1000;
const SIZE = GRID_LEN * GRID_LEN;

const RULES = {
  1: {
    on: () => 1,
    off: () => 0,
    toggle: (v) => v ^ 1,
  },
  2: {
    on: (v) => v + 1,
    off: (v) => Math.max(0, v - 1),
    toggle: (v) => v + 2,
  }
}

const instructions = input.map((line) => {
  let m;
  const [x1, y1, x2, y2] = line.match(/\d+/g)?.map(Number) ?? [];
  if (m = line.match(/on|off|toggle/))
    return { op: m[0], x1, y1, x2, y2 };
  else return 0;
});

function solve(part) {
  const grid = new Uint16Array(SIZE);
  const rules = RULES[part];

  for (const l of instructions.filter(Boolean)) {
    const apply = rules[l.op];
    for (let j = l.y1; j <= l.y2; j++) {
      for (let i = l.x1; i <= l.x2; i++) {
        const k = j * GRID_LEN + i;
        grid[k] = apply(grid[k]);
      }
    }
  }
  return grid.reduce((sum, v) => sum + v, 0);
}

console.log(solve(1), solve(2));