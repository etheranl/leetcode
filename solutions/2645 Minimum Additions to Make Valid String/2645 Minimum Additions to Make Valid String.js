/**
 * @desc see:https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function addMinimum(word) {
    const s = 'abc';
    let ans = 0;
    const n = word.length;
    for(let i = 0, j = 0; j < n; i = (i + 1) % 3){
        if (word[j] !== s[i]) {
            ++ans;
        } else {
            ++j;
        }
    }
    if (word[n - 1] === 'b') {
        ++ans;
    } else if (word[n - 1] === 'a') {
        ans += 2;
    }
    return ans;
}
