/**
 * @desc see:https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/
 */

var simpleGraphExists = function(degrees) {
  let total = 0;
  for (let i = 0; i < degrees.length; i++) total += degrees[i];
  if (total % 2 !== 0) return false;

  const d = degrees.slice().sort((a, b) => b - a);
  const n = d.length;
  let lhs = 0;
  let suffix1 = total;
  let suffix2 = 0;
  let i = n - 1;

  for (let k = 1; k <= n; k++) {
    lhs += d[k - 1];
    suffix1 -= d[k - 1];
    while (i >= 0 && d[i] < k) {
      suffix2 += d[i];
      i--;
    }
    const rhs = k * (k - 1) + (i - k + 1 > 0 ? (i - k + 1) * k + suffix2 : suffix1);
    if (lhs > rhs) return false;
  }
  return true;
};
