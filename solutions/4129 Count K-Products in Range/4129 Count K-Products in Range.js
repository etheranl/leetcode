/**
 * @desc see:https://leetcode.com/problems/count-k-products-in-range/description/
 */

var countKProducts = function(k, l, r) {
  let minProd = 1;
  for (let i = 2; i <= k; i++) {
    minProd *= i;
    if (minProd > r) return 0;
  }
  if (l < minProd) l = minProd;

  const lookup = new Uint8Array(r - l + 1);
  let result = 0;

  function backtrack(total, curr, cnt) {
    if (cnt === 1) {
      const start = Math.max(curr, Math.floor((l + total - 1) / total));
      for (let prod = total * start; prod <= r; prod += total) {
        const idx = prod - l;
        if (lookup[idx] === 0) {
          lookup[idx] = 1;
          result++;
        }
      }
      return;
    }
    let mn = total;
    for (let i = 0; i < cnt; i++) mn *= curr + i;
    while (mn <= r) {
      backtrack(total * curr, curr + 1, cnt - 1);
      mn = (mn / curr) * (curr + cnt);
      curr++;
    }
  }

  backtrack(1, 2, k - 1);
  return result;
};
