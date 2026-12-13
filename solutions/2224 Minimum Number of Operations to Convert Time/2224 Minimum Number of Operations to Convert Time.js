/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/
 */

/**
 * @param {string} current
 * @param {string} correct
 * @return {number}
 */
var convertTime = function(current, correct) {
  const toMinutes = time => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  let diff = toMinutes(correct) - toMinutes(current);
  const increments = [60, 15, 5, 1];
  let result = 0;

  for (const increment of increments) {
    result += Math.floor(diff / increment);
    diff %= increment;
  }

  return result;
};
