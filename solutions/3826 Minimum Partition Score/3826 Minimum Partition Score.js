/**
 * @desc see:https://leetcode.com/problems/minimum-partition-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minPartitionScore = function(nums, k) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }
  let dp = new Float64Array(n + 1).fill(Infinity);
  let nextDp = new Float64Array(n + 1);
  dp[0] = 0;
  const hm = new Float64Array(n + 1);
  const hb = new Float64Array(n + 1);

  for (let j = 0; j < k; j++) {
    nextDp.fill(Infinity);
    let head = 0, tail = 0;
    const end = n - k + j;
    for (let i = j; i <= end; i++) {
      if (dp[i] < Infinity) {
        const px = prefix[i];
        const m = -px;
        const b = dp[i] + (px * px - px) / 2;
        while (
          tail - head >= 2 &&
          BigInt(hb[tail - 1] - hb[tail - 2]) * BigInt(hm[tail - 1] - m) >=
            BigInt(b - hb[tail - 1]) * BigInt(hm[tail - 2] - hm[tail - 1])
        ) {
          tail--;
        }
        hm[tail] = m;
        hb[tail] = b;
        tail++;
      }
      const x = prefix[i + 1];
      while (
        tail - head >= 2 &&
        hm[head] * x + hb[head] >= hm[head + 1] * x + hb[head + 1]
      ) {
        head++;
      }
      nextDp[i + 1] = hm[head] * x + hb[head] + (x * x + x) / 2;
    }
    const tmp = dp;
    dp = nextDp;
    nextDp = tmp;
  }
  return dp[n];
};
