const input = "ryvgrvvyoovvoyygyrvogorovroogoyoryyyrgvovrvoyovgovovorygvggooogrryvygrvggrgroyvvgvoyororooyroorroygvvrrryyyvgvvooyvvyvgrgogoorrvvgvyvooyvgrvovoygrryroovoogvrgyyogrryyyoovvoyyyyyvyovvooyvvoyggyoooryyryoyoyryygrovoovrooyrgogorovvrovgrvyoorvoyyovyoyroorrrvgvogyyoovoovgryrgoogovrgvoyvvoorvoovvrgyroogrovoyooyvrvgryorgyoogyvgrryggrggrvovovvroygovgyvororvgrgyroorvgvyrgvoorryroyoygovovygoorryyoooggoooyoygvgvrgooovoyovoryvrorrorgygyrgogyrgggyyooovvygoyogvvoogrgoorrovvovovggvroyrvgvvvooyvovrooyroorvyyyyoygoyooogyogvvoygyrvrrroyrvoooooryovvyryovoyvgvrroooyvvvgyrgoooyooogrrorvroyyvroyvogvyvyorovooyroyrogoooryryyrrogogrgorrgrovyoyovvvvygovovovvrogggvvovrogoyvvorooyyryvoyvvrgooyvvvygrvrggvrorogvvovoorvyyvoogrgoroorvoorgvyryorvgggvyyogogyooovgrvvoovyyrrryryyroovyryvryovrgrorvrvvogoovoryoyoyrvvoorgyogvvvgogyrrvgrrvoogyrgggorvoorovrvyovyroroyoygyoyroyovyyvogoyygryvorgroyyygryvryrgrygvggvggryyyoovvyovyyygyorvvyyyorvgrrvrvyrvooooryooooogogvyrgvvggyrogovorryvvoyoorrvryyyrooroooogrogryvvvgggr"
const colors = "roygbv";


function partOne(input) {

  let pos = 0;
  let total = 0;

  for (const ch of input) {
    const dest = colors.indexOf(ch);
    let d = ((dest - pos) % 6 + 6) % 6;
    if (d == 0) d = 6;
    total += d;
    pos = dest;
  }

  return total;
}

function partTwo(input) {

  const cnt = Array(6).fill(0);

  for (const ch of input) {
    cnt[colors.indexOf(ch)]++;
  }

  let base = 0;
  let presentMask = 0;

  for (let c = 0; c < 6; c++) {
    if (cnt[c] > 0) {
      presentMask |= (1 << c);
      base += (cnt[c] - 1) * 6;
    }
  }

  const memo = new Map();

  function dist(from, to) {
    let d = (to - from + 6) % 6;
    return d === 0 ? 6 : d;
  }

  function dp(mask, pos) {
    if (mask === presentMask) return 0;

    const key = mask + "," + pos;
    if (memo.has(key)) return memo.get(key);

    let best = 0;

    for (let c = 0; c < 6; c++) {
      if (!(presentMask & (1 << c))) continue;
      if (mask & (1 << c)) continue;

      best = Math.max(
        best,
        dist(pos, c) +
        dp(mask | (1 << c), c)
      );
    }

    memo.set(key, best);
    return best;
  }

  const answer = base + dp(0, 0);

  return answer;
}
console.log(partOne(input));
console.log(partTwo(input));
