/**
 * @desc see:https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/
 */

var countXorSubarrays = function(nums, k) {
  const n = nums.length;
  let mx = k > 1 ? k : 1;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const bitLen = 32 - Math.clz32(mx);
  const maxNodes = 1 + (n + 1) * bitLen;
  const left = new Int32Array(maxNodes);
  const right = new Int32Array(maxNodes);
  const cnt = new Int32Array(maxNodes);
  let nodeCount = 1;

  const add = (num) => {
    let curr = 0;
    for (let i = bitLen - 1; i >= 0; i--) {
      if (((num >> i) & 1) === 0) {
        if (left[curr] === 0) left[curr] = nodeCount++;
        curr = left[curr];
      } else {
        if (right[curr] === 0) right[curr] = nodeCount++;
        curr = right[curr];
      }
      cnt[curr]++;
    }
  };

  const query = (prefix) => {
    let res = 0;
    let curr = 0;
    let reachedEnd = true;
    for (let i = bitLen - 1; i >= 0; i--) {
      const t = (k >> i) & 1;
      const x = (prefix >> i) & 1;
      if (t === 0) {
        const alt = (x ^ 1) === 0 ? left[curr] : right[curr];
        if (alt !== 0) res += cnt[alt];
      }
      curr = (t ^ x) === 0 ? left[curr] : right[curr];
      if (curr === 0) {
        reachedEnd = false;
        break;
      }
    }
    if (reachedEnd) res += cnt[curr];
    return res;
  };

  let result = 0;
  let prefix = 0;
  add(0);
  for (let i = 0; i < n; i++) {
    prefix ^= nums[i];
    result += query(prefix);
    add(prefix);
  }
  return result;
};
