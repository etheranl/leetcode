/**
 * @desc see:https://leetcode.com/problems/find-the-original-typed-string-i/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function possibleStringCount(word) {
    let f = 1;
    for(let i = 1; i < word.length; ++i){
        f += word[i] === word[i - 1] ? 1 : 0;
    }
    return f;
}
