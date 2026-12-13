/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/description/
 */

/**
 * @param {number} divisor1
 * @param {number} divisor2
 * @param {number} uniqueCnt1
 * @param {number} uniqueCnt2
 * @return {number}
 */
var minimizeSet = function(divisor1, divisor2, uniqueCnt1, uniqueCnt2) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };
  const lcm = (divisor1 / gcd(divisor1, divisor2)) * divisor2;
  const totalNeeded = uniqueCnt1 + uniqueCnt2;
  let left = 1;
  let right = 2 * totalNeeded;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const cnt1 = mid - Math.floor(mid / divisor1);
    const cnt2 = mid - Math.floor(mid / divisor2);
    const cnt = mid - Math.floor(mid / lcm);
    if (cnt1 >= uniqueCnt1 && cnt2 >= uniqueCnt2 && cnt >= totalNeeded) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left;
};
