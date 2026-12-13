/**
 * @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/
 */

const MAX_BITS_3621 = 52;
const NCR_3621 = Array.from({ length: MAX_BITS_3621 + 1 }, () => new Array(MAX_BITS_3621 + 1).fill(0));
for (let i = 0; i <= MAX_BITS_3621; i++) {
  for (let j = 0; j <= i; j++) {
    NCR_3621[i][j] = j === 0 || j === i ? 1 : NCR_3621[i - 1][j] + NCR_3621[i - 1][j - 1];
  }
}
const DEPTH_3621 = new Uint8Array(MAX_BITS_3621 + 1);
for (let i = 2; i <= MAX_BITS_3621; i++) {
  let x = i;
  let pc = 0;
  while (x > 0) {
    x &= x - 1;
    pc++;
  }
  DEPTH_3621[i] = DEPTH_3621[pc] + 1;
}

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var popcountDepth = function(n, k) {
  if (k === 0) return 1;
  const bin = n.toString(2);
  const len = bin.length;
  if (k === 1) return len - 1;

  const count = (c) => {
    let res = 0;
    let cnt = 0;
    for (let i = 0; i < len; i++) {
      if (bin.charCodeAt(i) === 49) {
        const rem = len - 1 - i;
        const need = c - cnt;
        if (need >= 0 && need <= rem) {
          res += NCR_3621[rem][need];
        }
        cnt++;
      }
    }
    if (cnt === c) res++;
    return res;
  };

  let ans = 0;
  for (let c = 2; c <= len; c++) {
    if (DEPTH_3621[c] === k - 1) {
      ans += count(c);
    }
  }
  return ans;
};
