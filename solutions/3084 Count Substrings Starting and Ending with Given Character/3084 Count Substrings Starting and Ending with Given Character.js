/**
 * @desc see:https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/
 */

/**
 * @param {string} s
 * @param {character} c
 * @return {number}
 */
function countSubstrings(s, c) {
    const cnt = s.split('').filter((ch)=>ch === c).length;
    return cnt + Math.floor(cnt * (cnt - 1) / 2);
}
