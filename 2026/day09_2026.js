import { readFileSync } from 'node:fs';
import { strictEqual } from 'node:assert/strict';

const UP = 1, RIGHT = 2, DOWN = 4, LEFT = 8;

const SHAPES = new Map([
  ['|', UP | DOWN], ['-', LEFT | RIGHT], ['F', DOWN | RIGHT],
  ['7', DOWN | LEFT], ['L', UP | RIGHT], ['J', UP | LEFT],
]);

const COST = new Map([
  [UP | DOWN, 2], [LEFT | RIGHT, 3], [DOWN | RIGHT, 5],
  [DOWN | LEFT, 7], [UP | RIGHT, 11], [UP | LEFT, 13],
]);

function parse(text) {
  const rows = text.trim().split(/\r?\n/).map((row) => row.trimEnd());
  const width = Math.max(...rows.map((row) => row.length));
  const idAt = new Int32Array(rows.length * width).fill(-1);
  const nodes = [];

  rows.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      if (ch === '#') return;
      idAt[r * width + c] = nodes.length;
      nodes.push({ r, c, shape: SHAPES.get(ch) ?? 0, links: [] });
    });
  });

  const edges = [];
  nodes.forEach((node, a) => {
    for (const [dr, dc, here, there] of [[0, 1, RIGHT, LEFT], [1, 0, DOWN, UP]]) {
      const r = node.r + dr, c = node.c + dc;
      const b = r < rows.length && c < width ? idAt[r * width + c] : -1;
      if (b < 0) continue;
      node.links.push({ node: b, edge: edges.length, dir: here });
      nodes[b].links.push({ node: a, edge: edges.length, dir: there });
      edges.push([a, b]);
    }
  });

  return { nodes, edges };
}

class Solver {
  constructor({ nodes, edges }, { loops }) {
    this.nodes = nodes;
    this.edges = edges;
    this.loops = loops;                                         // part 2 rules
    this.state = new Int8Array(edges.length);                   // 0 unknown, 1 on, -1 off
    this.on = new Uint8Array(nodes.length);                     // on-edges per tile
    this.open = Uint8Array.from(nodes, (n) => n.links.length);  // unknown edges per tile
    this.end = Int32Array.from(nodes, (_, i) => i);             // other end of tile's segment
    this.count = new Int32Array(1);                             // total on-edges
    this.trail = [];                                            // flat [array, index, old, ...]
  }

  #set(arr, i, v) {
    this.trail.push(arr, i, arr[i]);
    arr[i] = v;
  }

  undo(mark) {
    const { trail } = this;
    while (trail.length > mark) {
      const old = trail.pop(), i = trail.pop(), arr = trail.pop();
      arr[i] = old;
    }
  }

  #rules(x, queue) {
    const used = this.on[x], free = this.open[x];
    if (used + free < 2) return false;
    if (free && (used === 2 || used + free === 2)) {
      const value = used === 2 ? -1 : 1;
      for (const { edge } of this.nodes[x].links)
        if (this.state[edge] === 0) queue.push(edge, value);
    }
    return true;
  }

  propagate(queue) {
    const { state, on, open, end, count, edges, nodes } = this;
    while (queue.length) {
      const value = queue.pop(), e = queue.pop();
      if (state[e] === value) continue;
      if (state[e] !== 0) return false;

      const [a, b] = edges[e];
      this.#set(state, e, value);
      this.#set(open, a, open[a] - 1);
      this.#set(open, b, open[b] - 1);

      if (value === 1) {
        if (on[a] === 2 || on[b] === 2) return false;
        this.#set(on, a, on[a] + 1);
        this.#set(on, b, on[b] + 1);
        this.#set(count, 0, count[0] + 1);

        if (this.loops) {
          const ea = end[a], eb = end[b];
          if (ea === b) {
            if (count[0] !== nodes.length) return false;  // loop closed too early
          } else {
            this.#set(end, ea, eb);
            this.#set(end, eb, ea);
            if (count[0] + 1 < nodes.length)               // joining the ends = small loop
              for (const { node, edge } of nodes[ea].links)
                if (node === eb && state[edge] === 0) queue.push(edge, -1);
          }
        }
      }
      if (!this.#rules(a, queue) || !this.#rules(b, queue)) return false;
    }
    return true;
  }

  #connected() {
    const seen = new Uint8Array(this.nodes.length);
    const todo = [0];
    let reached = 1;
    seen[0] = 1;
    while (todo.length) {
      for (const { node, edge } of this.nodes[todo.pop()].links) {
        if (seen[node] || this.state[edge] === -1) continue;
        seen[node] = 1;
        reached++;
        todo.push(node);
      }
    }
    return reached === this.nodes.length;
  }

  seed() {
    const queue = [];
    for (const [x, { shape, links }] of this.nodes.entries()) {
      if (shape) {
        let sides = 0;
        for (const { edge, dir } of links) {
          sides |= dir;
          queue.push(edge, shape & dir ? 1 : -1);
        }
        if (shape & ~sides) return false;  // points off the board or into #
      }
      if (!this.#rules(x, queue)) return false;
    }
    return this.propagate(queue);
  }

  search() {
    const n = this.nodes.length, stack = [];
    if (!this.#connected()) return false;
    let lo = 0;
    for (;;) {
      while (lo < n && !this.open[lo]) lo++;
      if (lo === n) return true;

      const { edge } = this.nodes[lo].links.find((l) => this.state[l.edge] === 0);
      stack.push({ edge, node: lo, mark: this.trail.length });
      let ok = this.propagate([edge, 1]) && this.#connected();

      while (!ok) {
        const frame = stack.pop();
        if (!frame) return false;
        this.undo(frame.mark);
        lo = frame.node;
        ok = this.propagate([frame.edge, -1]) && this.#connected();
      }
    }
  }

  printTime() {
    let total = 0;
    for (const [x, { r, c, links }] of this.nodes.entries()) {
      if (this.open[x]) continue;  // shape not pinned down
      let mask = 0;
      for (const { edge, dir } of links) if (this.state[edge] === 1) mask |= dir;
      total += COST.get(mask) * (1 + r + 1000 * c);
    }
    return total;
  }
}

const part1 = (text) => {
  const solver = new Solver(parse(text), { loops: false });
  if (!solver.seed()) throw new Error('contradiction in the input');
  return solver.printTime();
};

const part2 = (text) => {
  const solver = new Solver(parse(text), { loops: true });
  if (!solver.seed() || !solver.search()) throw new Error('no single loop fits');
  return solver.printTime();
};

const examples = [
  ['...#..\n......\nF...F.\nL..7..\n......\n...#..', 290521, 662985],
  ['F-7\n|#|\nL-J', 50104, 50104],
  ['..........\n.|.F..|...\n..|....-..\n...L.F-..J\nL...#...-.\n' +
   '.....-...|\n..7#L..|..\n|.........\n..||..-.-.\n..........', 1853455, 2663193],
];
for (const [text, p1, p2] of examples) {
  strictEqual(part1(text), p1);
  strictEqual(part2(text), p2);
}

const input = readFileSync(process.argv[2] ?? 'input.txt', 'utf8');
console.log(`Part 1: ${part1(input)}`);
console.log(`Part 2: ${part2(input)}`);