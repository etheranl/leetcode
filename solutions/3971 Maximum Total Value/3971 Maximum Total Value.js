/**
 * @desc see:https://leetcode.com/problems/maximum-total-value/description/
 */

/**
 * @param {number[]} value
 * @param {number[]} decay
 * @param {number} m
 * @return {number}
 */
var maxTotalValue = function(value, decay, m) {
  const n = value.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (value[i] > mx) mx = value[i];
  }

  const countAtLeast = (x) => {
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= x) {
        cnt += Math.floor((value[i] - x) / decay[i]) + 1;
        if (cnt > m) return cnt;
      }
    }
    return cnt;
  };

  const MOD = 1000000007n;
  const sumAtLeast = (x) => {
    let sum = 0n;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= x) {
        const tNum = Math.floor((value[i] - x) / decay[i]) + 1;
        cnt += tNum;
        const t = BigInt(tNum);
        const first = BigInt(value[i]);
        const last = first - BigInt(decay[i]) * (t - 1n);
        sum = (sum + ((first + last) * t) / 2n) % MOD;
      }
    }
    return [sum, cnt];
  };

  if (countAtLeast(1) <= m) {
    return Number(sumAtLeast(1)[0]);
  }

  let left = 2, right = mx;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (countAtLeast(mid) <= m) right = mid - 1;
    else left = mid + 1;
  }
  const [sum, cnt] = sumAtLeast(left);
  return Number((sum + BigInt(m - cnt) * BigInt(left - 1)) % MOD);
};
