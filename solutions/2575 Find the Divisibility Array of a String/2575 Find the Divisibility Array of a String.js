/**
 * @desc see:https://leetcode.com/problems/find-the-divisibility-array-of-a-string/description/
 */

/**
 * @param {string} word
 * @param {number} m
 * @return {number[]}
 */
function divisibilityArray(word, m) {
    const ans = [];
    let x = 0;
    for (const c of word){
        x = (x * 10 + Number(c)) % m;
        ans.push(x === 0 ? 1 : 0);
    }
    return ans;
}
