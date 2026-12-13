/**
 * @desc see:https://leetcode.com/problems/trim-trailing-vowels/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function trimTrailingVowels(s) {
    let i = s.length - 1;
    while(i >= 0 && 'aeiou'.indexOf(s[i]) !== -1){
        i--;
    }
    return s.slice(0, i + 1);
}
