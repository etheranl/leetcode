/**
 * @desc see:https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeXorAndXor = function(nums) {
  const n = nums.length;
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  const bitLen = maxVal === 0 ? 1 : 32 - Math.clz32(maxVal);

  const size = 1 << n;
  const fullMask = size - 1;
  const andArr = new Int32Array(size);
  const xorArr = new Int32Array(size);
  const orArr = new Int32Array(size);

  for (let mask = 1; mask < size; mask++) {
    const lb = mask & -mask;
    const prev = mask ^ lb;
    const i = 31 - Math.clz32(lb);
    andArr[mask] = prev ? andArr[prev] & nums[i] : nums[i];
    xorArr[mask] = xorArr[prev] ^ nums[i];
    orArr[mask] = orArr[prev] | nums[i];
  }

  const base = new Int32Array(bitLen);
  let result = 0;

  for (let mask = 0; mask < size; mask++) {
    const rem = fullMask ^ mask;
    const totalAnd = andArr[mask];
    const totalXor = xorArr[rem];
    const notXor = ~totalXor;
    if (totalAnd + totalXor + 2 * (orArr[rem] & notXor) <= result) continue;

    base.fill(0);
    for (let r = rem; r !== 0; r &= r - 1) {
      const i = 31 - Math.clz32(r & -r);
      let x = nums[i] & notXor;
      while (x !== 0) {
        const b = 31 - Math.clz32(x);
        if (base[b] === 0) {
          base[b] = x;
          break;
        }
        x ^= base[b];
      }
    }

    let maxXor = 0;
    for (let i = bitLen - 1; i >= 0; i--) {
      if (base[i] !== 0 && (maxXor ^ base[i]) > maxXor) {
        maxXor ^= base[i];
      }
    }

    const cand = totalAnd + totalXor + 2 * maxXor;
    if (cand > result) result = cand;
  }
  return result;
};
