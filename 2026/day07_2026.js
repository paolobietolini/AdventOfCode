const sub = new Map(); // solved var -> { c: Map(freeVar -> coef), k: [x, y] }
const expr = n => sub.get(n) ?? { c: new Map([[n, 1]]), k: [0, 0] };

function addScaled(acc, e, s) {
  for (const [v, c] of e.c) {
    const n = (acc.c.get(v) ?? 0) + s * c;
    Math.abs(n) < 1e-9 ? acc.c.delete(v) : acc.c.set(v, n);
  }
  acc.k[0] += s * e.k[0];
  acc.k[1] += s * e.k[1];
}

// Adds the equation: sum(coef * var) + k = 0
function addEq(terms, k) {
  const acc = { c: new Map(), k: [...k] };
  for (const [n, s] of terms) addScaled(acc, expr(n), s);
  let pivot, p = 0;
  for (const [v, c] of acc.c) if (Math.abs(c) > Math.abs(p)) { pivot = v; p = c; }
  if (pivot === undefined) return; // redundant rule
  const e = { c: new Map(), k: [-acc.k[0] / p, -acc.k[1] / p] };
  for (const [v, c] of acc.c) if (v !== pivot) e.c.set(v, -c / p);
  for (const ex of sub.values()) {
    const c = ex.c.get(pivot);
    if (c !== undefined) { ex.c.delete(pivot); addScaled(ex, e, c); }
  }
  sub.set(pivot, e);
}

for (const line of input.trim().split('\n')) {
  let m;
  if ((m = line.match(/^(\w+) is at (-?\d+),(-?\d+)$/)))
    addEq([[m[1], 1]], [-m[2], -m[3]]);
  else if ((m = line.match(/^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)$/)))
    addEq([[m[1], 1], [m[4], -1]], [-m[2], -m[3]]);
  else if ((m = line.match(/^(\w+) is between (\w+) and (\w+)$/)))
    addEq([[m[1], 2], [m[2], -1], [m[3], -1]], [0, 0]);
}

const solve = n => {
  const e = expr(n);
  return e.c.size ? 'undetermined' : e.k.map(Math.round).join(',');
};
console.log(solve('SHOVEL'), solve('X'));