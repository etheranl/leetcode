/**
 * @desc see:https://leetcode.com/problems/once-twice/description/
 */

var onceTwice = function(nums) {
  let dp0 = ~0;
  let dp1 = 0;
  let dp2 = 0;
  for (const x of nums) {
    const n0 = (x & dp2) | (~x & dp0);
    const n1 = (x & dp0) | (~x & dp1);
    const n2 = (x & dp1) | (~x & dp2);
    dp0 = n0;
    dp1 = n1;
    dp2 = n2;
  }

  let b0 = ~0;
  let b1 = 0;
  let b2 = 0;
  for (const x of nums) {
    if ((~x & dp1) || (x & dp2)) continue;
    const n0 = (x & b2) | (~x & b0);
    const n1 = (x & b0) | (~x & b1);
    const n2 = (x & b1) | (~x & b2);
    b0 = n0;
    b1 = n1;
    b2 = n2;
  }

  return [b1, (b1 ^ dp1) | dp2];
};
