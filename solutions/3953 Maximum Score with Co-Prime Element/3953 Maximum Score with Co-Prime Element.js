/**
 * @desc see:https://leetcode.com/problems/maximum-score-with-co-prime-element/description/
 */

/**
 * @param {number[]} nums
 * @param {number} maxVal
 * @return {number}
 */
var maxScore = function(nums, maxVal) {
  let mx = maxVal;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }

  const spf = new Int32Array(mx + 1);
  const primes = [];
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (i * p > mx || p > spf[i]) break;
      spf[i * p] = p;
    }
  }

  const mu = new Int8Array(mx + 1);
  mu[1] = 1;
  for (let i = 2; i <= mx; i++) {
    const p = spf[i];
    const prev = i / p;
    mu[i] = spf[prev] === p ? 0 : -mu[prev];
  }

  const cnt = new Int32Array(mx + 1);
  for (let i = 0; i < nums.length; i++) cnt[nums[i]]++;

  const multipleCnt = new Int32Array(mx + 1);
  for (let i = 1; i <= mx; i++) {
    let sum = 0;
    for (let j = i; j <= mx; j += i) sum += cnt[j];
    multipleCnt[i] = sum;
  }

  const coprimeCnt = new Int32Array(mx + 1);
  for (let i = 1; i <= mx; i++) {
    const w = mu[i] * multipleCnt[i];
    if (w === 0) continue;
    for (let j = i; j <= mx; j += i) coprimeCnt[j] += w;
  }

  const n = nums.length;
  let result = 0;
  for (let i = 1; i <= mx; i++) {
    const c = n - coprimeCnt[i];
    if (cnt[i] > 0) {
      const score = i - (i !== 1 ? c - 1 : 0);
      if (score > result) result = score;
    } else if (i <= maxVal) {
      const score = i - (c > 1 ? c : 1);
      if (score > result) result = score;
    }
  }
  return result;
};
