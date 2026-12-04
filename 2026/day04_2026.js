const input = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

function fitsPeriod(line, p) {
  const slot = Array(p).fill('?');
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '?') continue;
    const r = i % p;
    if (slot[r] === '?') slot[r] = c;
    else if (slot[r] !== c) return false;
  }
  return true;
}

function minPeriod(line) {
  for (let p = 1; p < line.length; p++) {
    if (fitsPeriod(line, p)) return p;
  }
  return line.length;
}

const lines = input.trim().split(/\r?\n/);
const part1 = lines.reduce((sum, line) => sum + minPeriod(line), 0);
const part2 = minPeriod(input.replace(/\s+/g, ''));

console.log(part1);
console.log(part2);