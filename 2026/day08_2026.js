function resolve(p, L0) {
  // p is 1-indexed
  while (p > L0) {
    const m = p - L0;
    let n = Math.floor((Math.sqrt(8 * m + 1) - 1) / 2);
    while (n * (n + 1) / 2 < m) n++;      // smallest N with T(N) >= m
    while ((n - 1) * n / 2 >= m) n--;     // undo any float overshoot. i should've used python
    const k = m - (n - 1) * n / 2;
    p = 2 * n - k;
  }
  return p;
}

function password(seed, start, length) {
  let out = "";
  for (let p = start; p < start + length; p++) {
    out += seed[resolve(p, seed.length) - 1];
  }
  return out;
}

console.log(password("bdmwrvhq", 1514, 16));
console.log(password("bdmwrvhq", 100000000000000 + 1514, 16));