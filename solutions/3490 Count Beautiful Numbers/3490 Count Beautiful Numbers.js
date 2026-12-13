/**
 * @desc see:https://leetcode.com/problems/count-beautiful-numbers/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var beautifulNumbers = function(l, r) {
  const count = (x) => {
    if (x <= 0) return 0;
    const s = String(x);
    let dp = [new Map(), new Map()];
    dp[1].set(100, 1);
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i) - 48;
      const next = [new Map(), new Map()];
      for (let b = 0; b < 2; b++) {
        const limit = b ? c : 9;
        for (const [key, cnt] of dp[b]) {
          const total = key % 100;
          const mul = (key - total) / 100;
          for (let d = 0; d <= limit; d++) {
            const nb = b && d === c ? 1 : 0;
            const nmul = total === 0 && d === 0 ? mul : mul * d;
            const nkey = nmul * 100 + (total + d);
            next[nb].set(nkey, (next[nb].get(nkey) || 0) + cnt);
          }
        }
      }
      dp = next;
    }
    let res = 0;
    for (let b = 0; b < 2; b++) {
      for (const [key, cnt] of dp[b]) {
        const total = key % 100;
        const mul = (key - total) / 100;
        if (total > 0 && mul % total === 0) res += cnt;
      }
    }
    return res;
  };
  return count(r) - count(l - 1);
};
