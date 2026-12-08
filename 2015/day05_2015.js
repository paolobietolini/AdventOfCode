const isNice = (s) =>
  !/ab|cd|pq|xy/.test(s) &&
  (s.match(/[aeiou]/g) ?? []).length >= 3 &&
  /(.)\1/.test(s);


const isNice2 = (s) =>
  /([a-z]{2}).*\1/.test(s) &&
  /(.).{1}\1/.test(s)

const count = (fn) => input.trim().split('\n').filter(fn).length;
>
console.log(count(isNice), count(isNice2));
