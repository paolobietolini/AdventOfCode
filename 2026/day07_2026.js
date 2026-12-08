const defs = new Map();
const add = (n, d) => (defs.get(n) ?? defs.set(n, []).get(n)).push(d);

for (const line of input.trim().split('\n')) {
  let m;
  if ((m = line.match(/^(\w+) is at (-?\d+),(-?\d+)$/)))
    add(m[1], { t: 'at', x: +m[2], y: +m[3] });
  else if ((m = line.match(/^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)$/)))
    add(m[1], { t: 'from', dx: +m[2], dy: +m[3], ref: m[4] });
  else if ((m = line.match(/^(\w+) is between (\w+) and (\w+)$/)))
    add(m[1], { t: 'mid', a: m[2], b: m[3] });
}

const memo = new Map(), visiting = new Set();

function resolve(name) {
  if (memo.has(name)) return memo.get(name);
  if (visiting.has(name) || !defs.has(name)) return null;
  visiting.add(name);
  let res = null;
  for (const d of defs.get(name)) {
    if (d.t === 'at') res = [d.x, d.y];
    else if (d.t === 'from') {
      const r = resolve(d.ref);
      if (r) res = [r[0] + d.dx, r[1] + d.dy];
    } else {
      const a = resolve(d.a), b = resolve(d.b);
      if (a && b) res = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    }
    if (res) break;
  }
  visiting.delete(name);
  if (res) memo.set(name, res);
  return res;
}

console.log(resolve('SHOVEL').join(','));