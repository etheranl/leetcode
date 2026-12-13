/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var maximumSum = function(nums, m, l, r) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const dq = new Int32Array(n + 1);
  const dpVal = new Float64Array(n + 1);
  const dpCnt = new Int32Array(n + 1);

  const bestSingle = () => {
    let result = -Infinity;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const pj = prefix[j];
        while (head < tail && prefix[dq[tail - 1]] >= pj) tail--;
        dq[tail++] = j;
      }
      while (head < tail && dq[head] < i - r) head++;
      if (head < tail) {
        const cand = prefix[i] - prefix[dq[head]];
        if (cand > result) result = cand;
      }
    }
    return result;
  };

  const evaluate = (penalty) => {
    dpVal[0] = 0;
    dpCnt[0] = 0;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const vj = dpVal[j] - prefix[j];
        const cj = dpCnt[j];
        while (head < tail) {
          const b = dq[tail - 1];
          const vb = dpVal[b] - prefix[b];
          if (vj > vb || (vj === vb && cj < dpCnt[b])) tail--;
          else break;
        }
        dq[tail++] = j;
      }
      while (head < tail && dq[head] < i - r) head++;
      let bestV = dpVal[i - 1];
      let bestC = dpCnt[i - 1];
      if (head < tail) {
        const f = dq[head];
        const candV = (dpVal[f] - prefix[f]) + prefix[i] - penalty;
        const candC = dpCnt[f] + 1;
        if (candV > bestV || (candV === bestV && candC < bestC)) {
          bestV = candV;
          bestC = candC;
        }
      }
      dpVal[i] = bestV;
      dpCnt[i] = bestC;
    }
    return [dpVal[n], dpCnt[n]];
  };

  const single = bestSingle();
  const [dp0, cnt0] = evaluate(0);
  if (cnt0 === 0) return single;
  if (cnt0 <= m) return dp0;

  let left = 1, right = single;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (evaluate(mid)[1] <= m) right = mid - 1;
    else left = mid + 1;
  }
  return evaluate(left)[0] + m * left;
};
