/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function minimumPushes(word) {
    const n = word.length;
    let ans = 0;
    let k = 1;
    for(let i = 0; i < (n / 8 | 0); ++i){
        ans += k * 8;
        ++k;
    }
    ans += k * (n % 8);
    return ans;
}
