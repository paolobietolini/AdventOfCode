import fs from 'node:fs';
const input = fs.readFileSync('./2026/input.txt', 'utf8')
   .trim().split(/\r?\n/);



const graph = new Map();
const addEdge = (a,b) => {
  if (!graph.has(a)) graph.set(a, new Set());
  if (!graph.has(b)) graph.set(b, new Set());
  graph.get(a).add(b);
  graph.get(b).add(a);

}

for (const line of input) {
  const [node, rest=''] = line.split('-');
  for (const s of rest.split(','))
    if (s.trim() !== '') addEdge(Number(node), Number(s));
}


function findMiddle(adj) {
  const dist = new Map();
  const queue = [];
  for (const [node, neighbors] of adj) {
    if (neighbors.size < 4) {
      dist.set(node, 0);
      queue.push(node);
    }
  }
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    for (const n of adj.get(node)) {
      if (!dist.has(n)) {
        dist.set(n, dist.get(node) + 1);
        queue.push(n);
      }
    }
  }
  return queue.at(-1);
}
function embed(adj) {
  const N = Math.round(Math.sqrt(adj.size));
  const deg = id => adj.get(id).size;
  const corner = [...adj.keys()].find(id => deg(id) === 2);
  const [first] = adj.get(corner);

  // Row 0: walk the edge from the corner
  const row0 = [corner, first];
  while (row0.length < N) {
    const cur = row0.at(-1), prev = row0.at(-2);
    row0.push([...adj.get(cur)].find(n => n !== prev && deg(n) < 4));
  }

  const pos = new Map();
  row0.forEach((id, x) => pos.set(id, [x, 0]));

  // Each next row: the single unplaced neighbor of the light above
  let prevRow = row0;
  for (let y = 1; y < N; y++) {
    const row = prevRow.map(id => [...adj.get(id)].find(n => !pos.has(n)));
    row.forEach((id, x) => pos.set(id, [x, y]));
    prevRow = row;
  }

  if (pos.size !== adj.size) throw new Error(`placed ${pos.size} of ${adj.size}`);
  return pos;
}

function locate(pos, anchors, target) {
  const [[p1, w1], [p2, w2], [p3, w3]] = anchors.map(([id, w]) => [pos.get(id), w]);
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const d2 = sub(p2, p1), d3 = sub(p3, p1);   // local offsets
  const e2 = sub(w2, w1), e3 = sub(w3, w1);   // world offsets

  const det = d2[0] * d3[1] - d3[0] * d2[1];
  if (det === 0) throw new Error('anchors are collinear in the grid');

  // Write q = s*d2 + t*d3 (Cramer's rule), then world = w1 + s*e2 + t*e3
  const q = sub(pos.get(target), p1);
  const s = q[0] * d3[1] - d3[0] * q[1];
  const t = d2[0] * q[1] - q[0] * d2[1];
  return [0, 1].map(i => w1[i] + (s * e2[i] + t * e3[i]) / det);
}

const pos = embed(graph);
const [x, y] = locate(pos, [[1, [47, 30]], [2, [29, 59]], [3, [56, 35]]], 2026);
if (!Number.isInteger(x) || !Number.isInteger(y)) console.warn('non-integer result:', x, y);
console.log(findMiddle(graph));
console.log(`${x},${y}`);
