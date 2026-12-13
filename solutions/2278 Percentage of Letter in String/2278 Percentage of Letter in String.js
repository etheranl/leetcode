/**
 * @desc see:https://leetcode.com/problems/percentage-of-letter-in-string/description/
 */

/**
 * @param {string} s
 * @param {character} letter
 * @return {number}
 */
function percentageLetter(s, letter) {
    const count = s.split('').filter((c)=>c === letter).length;
    return Math.floor(100 * count / s.length);
}
