/**
 * @desc see:https://leetcode.com/problems/minimum-partition-score-ii/description/
 */

var minPartitionScore = function(nums, k) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }

  let mx = 0;
  const totalSum = prefix[n];
  for (let i = 1; i < n; i++) {
    const diff = prefix[i] * (totalSum - prefix[i]);
    if (diff > mx) mx = diff;
  }

  const hm = new Float64Array(n + 1);
  const hb = new Float64Array(n + 1);
  const hc = new Int32Array(n + 1);

  const keepMiddle = (i1, i2, m3, b3) => {
    const lhs = BigInt(hb[i2] - hb[i1]) * BigInt(hm[i2] - m3);
    const rhs = BigInt(b3 - hb[i2]) * BigInt(hm[i1] - hm[i2]);
    return lhs < rhs;
  };

  const evaluate = (lambda) => {
    let head = 0, tail = 1;
    hm[0] = 0;
    hb[0] = 0;
    hc[0] = 0;
    let dp = 0, cnt = 0;
    for (let i = 0; i < n; i++) {
      const x = prefix[i + 1];
      while (tail - head >= 2 && hm[head] * x + hb[head] > hm[head + 1] * x + hb[head + 1]) {
        head++;
      }
      dp = (hm[head] * x + hb[head]) + (x * x + x) / 2 + lambda;
      cnt = hc[head] + 1;
      const m3 = -x;
      const b3 = dp + (x * x - x) / 2;
      while (tail - head >= 2 && !keepMiddle(tail - 2, tail - 1, m3, b3)) {
        tail--;
      }
      hm[tail] = m3;
      hb[tail] = b3;
      hc[tail] = cnt;
      tail++;
    }
    return [dp, cnt];
  };

  let left = 0, right = mx;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (evaluate(mid)[1] <= k) right = mid - 1;
    else left = mid + 1;
  }
  return evaluate(left)[0] - k * left;
};
