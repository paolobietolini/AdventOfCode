import { readFileSync } from "node:fs";

const data = readFileSync('input.txt', { encoding: 'utf-8' }).trim();

const directions = {
  '>': [1, 0],
  '<': [-1, 0],
  '^': [0, 1],
  'v': [0, -1],
};
function countHouses(data, santas) {
  const pos = Array.from({ length: santas}, () => [0,0]);
  const houses = new Set(['0,0']);
  let i = 0;
  for (const m of data) {
    const [dx ,dy] = directions[m];
    const p = pos[i % santas];
    p[0] += dx;
    p[1] += dy;
    houses.add(`${p[0]},${p[1]}`);
    i++
  }
  return houses.size;
}


console.log(countHouses(data, 1));
console.log(countHouses(data, 2));