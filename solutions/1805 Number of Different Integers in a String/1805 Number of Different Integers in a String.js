/**
 * @desc see:https://leetcode.com/problems/number-of-different-integers-in-a-string/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function numDifferentIntegers(word) {
    return new Set(word.replace(/\D+/g, ' ').trim().split(' ').filter((v)=>v !== '').map((v)=>v.replace(/^0+/g, ''))).size;
}
