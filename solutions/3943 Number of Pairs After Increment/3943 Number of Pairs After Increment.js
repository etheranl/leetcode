/**
 * @desc see:https://leetcode.com/problems/number-of-pairs-after-increment/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfPairs = function(nums1, nums2, queries) {
  const cnt1Map = new Map();
  for (let i = 0; i < nums1.length; i++) {
    cnt1Map.set(nums1[i], (cnt1Map.get(nums1[i]) || 0) + 1);
  }
  const vals1 = [];
  const freq1 = [];
  for (const [val, freq] of cnt1Map) {
    vals1.push(val);
    freq1.push(freq);
  }
  const k1 = vals1.length;

  const m = nums2.length;
  const arr = Float64Array.from(nums2);
  const B = Math.floor(Math.sqrt(k1 * m)) + 1;
  const nb = Math.ceil(m / B);
  const cnt2 = Array.from({ length: nb }, () => new Map());
  for (let i = 0; i < nb; i++) {
    const map = cnt2[i];
    const start = i * B;
    const end = Math.min(start + B, m);
    for (let j = start; j < end; j++) {
      const v = arr[j];
      map.set(v, (map.get(v) || 0) + 1);
    }
  }
  const lazy = new Float64Array(nb);

  const updateRange = (map, left, right, val) => {
    for (let i = left; i <= right; i++) {
      const oldV = arr[i];
      const c = map.get(oldV) - 1;
      if (c === 0) map.delete(oldV);
      else map.set(oldV, c);
      const newV = oldV + val;
      arr[i] = newV;
      map.set(newV, (map.get(newV) || 0) + 1);
    }
  };

  const result = [];
  for (let qi = 0; qi < queries.length; qi++) {
    const q = queries[qi];
    if (q[0] === 2) {
      const tot = q[1];
      let total = 0;
      for (let j = 0; j < k1; j++) {
        const target = tot - vals1[j];
        const c1 = freq1[j];
        for (let i = 0; i < nb; i++) {
          const c2 = cnt2[i].get(target - lazy[i]);
          if (c2 !== undefined) total += c2 * c1;
        }
      }
      result.push(total);
    } else {
      const x = q[1], y = q[2], val = q[3];
      const bx = Math.floor(x / B);
      const by = Math.floor(y / B);
      if (bx === by) {
        updateRange(cnt2[bx], x, y, val);
      } else {
        updateRange(cnt2[bx], x, (bx + 1) * B - 1, val);
        for (let i = bx + 1; i < by; i++) {
          lazy[i] += val;
        }
        updateRange(cnt2[by], by * B, y, val);
      }
    }
  }
  return result;
};
