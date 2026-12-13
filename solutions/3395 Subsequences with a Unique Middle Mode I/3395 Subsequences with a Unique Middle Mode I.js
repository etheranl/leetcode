/**
 * @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencesWithMiddleMode = function(nums) {
  const MOD = 1000000007n;
  const n = nums.length;
  const nC2 = (x) => (x * (x - 1n)) >> 1n;

  const left = new Map();
  const right = new Map();
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    right.set(x, (right.get(x) || 0n) + 1n);
  }

  let leftXSq = 0n;
  let rightXSq = 0n;
  let leftXRightX = 0n;
  let leftXSqRightX = 0n;
  let leftXRightXSq = 0n;
  for (const c of right.values()) {
    rightXSq += c * c;
  }

  let res = 0n;
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    const lv = left.get(v) || 0n;
    let rv = right.get(v) || 0n;

    leftXSq -= lv * lv;
    rightXSq -= rv * rv;
    leftXRightX -= lv * rv;
    leftXSqRightX -= lv * lv * rv;
    leftXRightXSq -= lv * rv * rv;

    rv -= 1n;
    right.set(v, rv);

    const l = BigInt(i);
    const r = BigInt(n - 1 - i);
    const lOther = l - lv;
    const rOther = r - rv;

    res += nC2(l) * nC2(r);
    res -= nC2(lOther) * nC2(rOther);
    res -= (((leftXSq - lOther) * rOther - (leftXSqRightX - leftXRightX)) * rv) >> 1n;
    res -= (((rightXSq - rOther) * lOther - (leftXRightXSq - leftXRightX)) * lv) >> 1n;
    res -= lv * leftXRightX * rOther - lv * leftXRightXSq;
    res -= rv * leftXRightX * lOther - rv * leftXSqRightX;
    res -= (rv * (leftXSqRightX - leftXRightX)) >> 1n;
    res -= (lv * (leftXRightXSq - leftXRightX)) >> 1n;

    const newLv = lv + 1n;
    left.set(v, newLv);
    leftXSq += newLv * newLv;
    rightXSq += rv * rv;
    leftXRightX += newLv * rv;
    leftXSqRightX += newLv * newLv * rv;
    leftXRightXSq += newLv * rv * rv;
  }

  return Number(((res % MOD) + MOD) % MOD);
};
