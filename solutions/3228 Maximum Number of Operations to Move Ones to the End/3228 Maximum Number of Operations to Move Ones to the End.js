/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxOperations(s) {
    let [ans, cnt] = [
        0,
        0
    ];
    const n = s.length;
    for(let i = 0; i < n; ++i){
        if (s[i] === '1') {
            ++cnt;
        } else if (i && s[i - 1] === '1') {
            ans += cnt;
        }
    }
    return ans;
}
