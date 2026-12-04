import { createHash } from 'node:crypto';


function hasLeadingZeros(d, n) {
  for (let i = 0; i < n; i++) {
    const byte = d[i >> 1];
    const nibble = (i & 1) === 0 ? byte >> 4 : byte & 0x0F;
    if (nibble !== 0) return false;
  }
  return true;
}

function computeMd5(input) {
  const digest = createHash('md5')
    .update(input)
    .digest();

  return digest;
}

function findLowest(key, nzeros, start) {
  for (let n = start; ; n++) {
    let digest = computeMd5(key + n);
    if (hasLeadingZeros(digest, nzeros))
      return n;
  }
}
let key = 'iwrupvqb';
const p1 = findLowest(key, 5, 0);
const p2 = findLowest(key, 6, p1);

console.log(p1, p2);
