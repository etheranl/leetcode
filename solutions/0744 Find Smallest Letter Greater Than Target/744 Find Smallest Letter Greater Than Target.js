/**
 * @desc see:https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/
 */

/**
 * @param {character[]} letters
 * @param {character} target
 * @return {character}
 */
var nextGreatestLetter = function(letters, target) {
  return letters.find(l => l > target) || letters[0];
};
