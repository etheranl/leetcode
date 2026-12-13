/**
 * @desc see:https://leetcode.com/problems/similar-rgb-color/description/
 */

/**
 * @param {string} color
 * @return {string}
 */
var similarRGB = function(color) {
  const shorthandValues = [
    '00', '11', '22', '33', '44', '55', '66', '77',
    '88', '99', 'aa', 'bb', 'cc', 'dd', 'ee', 'ff'
  ];

  const red = helper(color.slice(1, 3));
  const green = helper(color.slice(3, 5));
  const blue = helper(color.slice(5, 7));

  return `#${red}${green}${blue}`;

  function helper(hex) {
    const value = parseInt(hex, 16);
    let minDiff = Infinity;
    let closest = '';

    for (const shorthand of shorthandValues) {
      const shorthandValue = parseInt(shorthand, 16);
      const diff = Math.abs(value - shorthandValue);
      if (diff < minDiff) {
        minDiff = diff;
        closest = shorthand;
      }
    }

    return closest;
  }
};
