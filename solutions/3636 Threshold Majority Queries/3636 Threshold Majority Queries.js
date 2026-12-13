/**
 * @desc see:https://leetcode.com/problems/threshold-majority-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var subarrayMajority = function(nums, queries) {
  const n = nums.length;
  const qLen = queries.length;

  const sortedNums = Array.from(new Set(nums)).sort((a, b) => a - b);
  const valToIdx = new Map();
  for (let i = 0; i < sortedNums.length; i++) {
    valToIdx.set(sortedNums[i], i);
  }

  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = valToIdx.get(nums[i]);
  }

  const B = Math.max(1, Math.floor(n / Math.sqrt(qLen)));
  const numBlocks = Math.floor((n - 1) / B) + 1;
  const buckets = Array.from({ length: numBlocks }, () => []);
  const ans = new Array(qLen).fill(-1);
  const cnt = new Int32Array(sortedNums.length);

  for (let qi = 0; qi < qLen; qi++) {
    const l = queries[qi][0];
    const r = queries[qi][1];
    const t = queries[qi][2];
    const bl = Math.floor(l / B);
    const br = Math.floor(r / B);
    if (bl === br) {
      let bestFreq = 0;
      let bestIdx = 0;
      for (let i = l; i <= r; i++) {
        const v = arr[i];
        const c = ++cnt[v];
        if (c > bestFreq || (c === bestFreq && v < bestIdx)) {
          bestFreq = c;
          bestIdx = v;
        }
      }
      ans[qi] = bestFreq >= t ? sortedNums[bestIdx] : -1;
      for (let i = l; i <= r; i++) cnt[arr[i]] = 0;
    } else {
      buckets[bl].push(qi);
    }
  }

  for (let b = 0; b < numBlocks; b++) {
    const bucket = buckets[b];
    if (bucket.length === 0) continue;
    bucket.sort((a, c) => queries[a][1] - queries[c][1]);

    const blockEnd = (b + 1) * B;
    let rPtr = blockEnd;
    let bestFreq = 0;
    let bestIdx = 0;

    for (let k = 0; k < bucket.length; k++) {
      const qi = bucket[k];
      const l = queries[qi][0];
      const r = queries[qi][1];
      const t = queries[qi][2];

      while (rPtr <= r) {
        const v = arr[rPtr++];
        const c = ++cnt[v];
        if (c > bestFreq || (c === bestFreq && v < bestIdx)) {
          bestFreq = c;
          bestIdx = v;
        }
      }

      const savedFreq = bestFreq;
      const savedIdx = bestIdx;

      for (let i = blockEnd - 1; i >= l; i--) {
        const v = arr[i];
        const c = ++cnt[v];
        if (c > bestFreq || (c === bestFreq && v < bestIdx)) {
          bestFreq = c;
          bestIdx = v;
        }
      }

      ans[qi] = bestFreq >= t ? sortedNums[bestIdx] : -1;

      for (let i = l; i < blockEnd; i++) {
        cnt[arr[i]]--;
      }
      bestFreq = savedFreq;
      bestIdx = savedIdx;
    }

    for (let i = blockEnd; i < rPtr; i++) {
      cnt[arr[i]] = 0;
    }
  }

  return ans;
};
