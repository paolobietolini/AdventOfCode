const input = "ryvgrvvyoovvoyygyrvogorovroogoyoryyyrgvovrvoyovgovovorygvggooogrryvygrvggrgroyvvgvoyororooyroorroygvvrrryyyvgvvooyvvyvgrgogoorrvvgvyvooyvgrvovoygrryroovoogvrgyyogrryyyoovvoyyyyyvyovvooyvvoyggyoooryyryoyoyryygrovoovrooyrgogorovvrovgrvyoorvoyyovyoyroorrrvgvogyyoovoovgryrgoogovrgvoyvvoorvoovvrgyroogrovoyooyvrvgryorgyoogyvgrryggrggrvovovvroygovgyvororvgrgyroorvgvyrgvoorryroyoygovovygoorryyoooggoooyoygvgvrgooovoyovoryvrorrorgygyrgogyrgggyyooovvygoyogvvoogrgoorrovvovovggvroyrvgvvvooyvovrooyroorvyyyyoygoyooogyogvvoygyrvrrroyrvoooooryovvyryovoyvgvrroooyvvvgyrgoooyooogrrorvroyyvroyvogvyvyorovooyroyrogoooryryyrrogogrgorrgrovyoyovvvvygovovovvrogggvvovrogoyvvorooyyryvoyvvrgooyvvvygrvrggvrorogvvovoorvyyvoogrgoroorvoorgvyryorvgggvyyogogyooovgrvvoovyyrrryryyroovyryvryovrgrorvrvvogoovoryoyoyrvvoorgyogvvvgogyrrvgrrvoogyrgggorvoorovrvyovyroroyoygyoyroyovyyvogoyygryvorgroyyygryvryrgrygvggvggryyyoovvyovyyygyorvvyyyorvgrrvrvyrvooooryooooogogvyrgvvggyrogovorryvvoyoorrvryyyrooroooogrogryvvvgggr"
const colors = "roygbv";


// Part 1
let p = 0, t = 0;
for (const ch of input) {
  const c = colors.indexOf(ch);
  let d = ((c - p + (colors.length - 1)) % colors.length + 1);
  t += d;
  p = c;
}

console.log(t);   



// Part 2
let pos = 0, total = 0;
const count = new Array(colors.length).fill(0);
for (const ch of input) count[colors.indexOf(ch)]++;
for (let i = 0; i < input.length; i++) {
  for (let k = 0; k < colors.length; k++) {
    const c = (pos - k + colors.length) % colors.length;
    if (count[c] > 0) {
      count[c]--;
      total += colors.length - k;
      pos = c;
      break;
    }
  }
}

console.log(total);