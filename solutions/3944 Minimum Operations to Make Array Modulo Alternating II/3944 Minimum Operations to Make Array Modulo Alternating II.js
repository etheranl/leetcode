/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/
 */

var minOperations = function(nums, k) {
  const cnt0 = new Int32Array(k);
  const cnt1 = new Int32Array(k);
  for (let i = 0; i < nums.length; i++) {
    if (i & 1) cnt1[nums[i] % k]++;
    else cnt0[nums[i] % k]++;
  }

  const half = Math.floor(k / 2);
  const isOdd = k & 1;

  const top2Dist = (cnt) => {
    let total = 0;
    let dist0 = 0;
    for (let i = 0; i < k; i++) {
      const x = cnt[i];
      total += x;
      dist0 += x * (i < k - i ? i : k - i);
    }
    let c = 0;
    for (let i = 1; i <= half; i++) c += cnt[i];

    let m1 = dist0, id1 = 0;
    let m2 = Infinity, id2 = -1;
    let prev = dist0;
    for (let i = 1; i < k; i++) {
      const midIdx = (i + half) % k;
      const cur = prev - c + (total - c) - (isOdd ? cnt[midIdx] : 0);
      c += cnt[midIdx] - cnt[i];
      if (cur < m1) {
        m2 = m1; id2 = id1;
        m1 = cur; id1 = i;
      } else if (cur < m2) {
        m2 = cur; id2 = i;
      }
      prev = cur;
    }
    return [m1, id1, m2, id2];
  };

  const [a1, ia1, a2] = top2Dist(cnt0);
  const [b1, ib1, b2] = top2Dist(cnt1);
  if (ia1 !== ib1) return a1 + b1;
  return a1 + b2 < a2 + b1 ? a1 + b2 : a2 + b1;
};
