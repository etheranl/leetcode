/**
 * @desc see:https://leetcode.com/problems/find-first-palindromic-string-in-the-array/description/
 */

/**
 * @param {string[]} words
 * @return {string}
 */
function firstPalindrome(words) {
    return words.find((w)=>w === w.split('').reverse().join('')) || '';
}
