/**
 * @desc see:https://leetcode.com/problems/sum-of-beautiful-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var totalBeauty = function(nums) {
  const MOD = 1000000007;
  const MOD_BIG = 1000000007n;
  const n = nums.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
  }

  const spf = new Int32Array(mx + 1);
  const phi = new Int32Array(mx + 1);
  for (let i = 0; i <= mx; i++) phi[i] = i;
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      for (let j = i; j <= mx; j += i) {
        if (spf[j] === 0) spf[j] = i;
        phi[j] -= Math.floor(phi[j] / i);
      }
    }
  }

  const divCache = new Array(mx + 1);
  const getDivs = (x) => {
    if (divCache[x]) return divCache[x];
    const divs = [1];
    let t = x;
    while (t > 1) {
      const p = spf[t];
      let cnt = 0;
      while (t % p === 0) {
        t = Math.floor(t / p);
        cnt++;
      }
      const curLen = divs.length;
      let mul = p;
      for (let c = 0; c < cnt; c++, mul *= p) {
        for (let j = 0; j < curLen; j++) {
          divs.push(divs[j] * mul);
        }
      }
    }
    divCache[x] = divs;
    return divs;
  };

  const lookup = Array.from({ length: mx + 1 }, () => []);
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    const divs = getDivs(x);
    for (let j = 0; j < divs.length; j++) {
      lookup[divs[j]].push(x);
    }
  }

  const valToIdx = new Int32Array(mx + 1);
  const bit = new Int32Array(n + 1);

  const countInc = (arr) => {
    const m = arr.length;
    const sorted = arr.slice().sort((a, b) => a - b);
    for (let i = 0; i < m; i++) {
      valToIdx[sorted[i]] = i + 1;
    }
    bit.fill(0, 1, m + 1);
    let total = 0;
    for (let i = 0; i < m; i++) {
      const idx = valToIdx[arr[i]];
      let ways = 1;
      for (let j = idx - 1; j > 0; j -= j & -j) {
        ways += bit[j];
        if (ways >= MOD) ways -= MOD;
      }
      for (let j = idx; j <= m; j += j & -j) {
        bit[j] += ways;
        if (bit[j] >= MOD) bit[j] -= MOD;
      }
      total += ways;
      if (total >= MOD) total -= MOD;
    }
    return total;
  };

  let result = 0;
  for (let g = 1; g <= mx; g++) {
    const arr = lookup[g];
    if (arr.length === 0) continue;
    const cnt = arr.length === 1 ? 1 : countInc(arr);
    result = (result + Number((BigInt(phi[g]) * BigInt(cnt)) % MOD_BIG)) % MOD;
  }
  return result;
};
