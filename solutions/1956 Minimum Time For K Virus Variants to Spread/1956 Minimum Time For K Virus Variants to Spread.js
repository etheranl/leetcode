/**
 * @desc see:https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/
 */

/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
var minDayskVariants = function(points, k) {
  let left = 0;
  let right = 200;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (check(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;

  function check(day) {
    for (let x = 1; x <= 100; x++) {
      for (let y = 1; y <= 100; y++) {
        let count = 0;
        for (const [px, py] of points) {
          if (Math.abs(x - px) + Math.abs(y - py) <= day) {
            count++;
          }
        }
        if (count >= k) {
          return true;
        }
      }
    }
    return false;
  }
};
