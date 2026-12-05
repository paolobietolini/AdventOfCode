const input = "[/3] [*9] [1->9] [*6] [bksp] [oct] [3] [0->9] [6]";
const parse = raw => {
  let m;
  if (raw === 'oct') return { op: 'oct' };
  if (raw === 'bksp') return { op: 'bksp' };
  if ((m = raw.match(/^([*/])(\d+)$/))) return { op: m[1], n: BigInt(m[2]) };
  if ((m = raw.match(/^(\d+)\s*->\s*(\d+)$/))) return { op: '->', from: m[1], to: m[2] };
  if (/^\d+$/.test(raw)) return { op: 'append', digits: raw };
  throw new Error(
    `Unknown button.
    The authorities have been notified.`);
}

const tokenize = s => [...s.matchAll(/\[([^\]]+)\]/g)].map(([, raw]) => parse(raw));

const press = (v, b) => {
  const s = v.toString();
  switch (b.op) {
    case 'append': return BigInt(s + b.digits);
    case '*': return v * b.n;
    case '/': return v / b.n;
    case '->': return BigInt(s.replaceAll(b.from, b.to));
    case 'oct': return BigInt(v.toString(8));
    case 'bksp': return BigInt(s.slice(0, -1) || '0');
  }
};


// Breadth-First Search (BFS)
const reachable = (buttons, { maxPresses = Infinity, limit = Infinity }) => {
  const tokens = tokenize(buttons);
  const seen = new Set([0n]);
  let frontier = [0n];
  for (let i = 0; i < maxPresses && frontier.length; i++) {
    const next = [];
    for (const v of frontier)
      for (const t of tokens) {
        const r = press(v, t);
        if (r > limit || seen.has(r)) continue;
        seen.add(r);
        next.push(r);
      }
    frontier = next;
  }
  return seen;
}


const sum = set => set.values().reduce((s, v) => s + v, 0n);
const p1 = sum(reachable(input, { maxPresses: 3 }));
const p2 = sum(reachable(input, { limit: 9999 }));

console.log(p1, p2);