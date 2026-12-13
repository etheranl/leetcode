/**
 * @desc see:https://leetcode.com/problems/string-compression/description/
 */

/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function (chars) {
  let write = 0;
  for (let i = 0; i < chars.length;) {
    let j = i;
    while (j < chars.length && chars[j] === chars[i]) j++;
    chars[write++] = chars[i];
    if (j - i > 1) for (const digit of String(j - i)) chars[write++] = digit;
    i = j;
  }
  return write;
};
