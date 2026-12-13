/**
 * @desc see:https://leetcode.com/problems/number-of-substrings-with-only-1s/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numSub(s) {
    const mod = 1_000_000_007;
    let [ans, cur] = [
        0,
        0
    ];
    for (const c of s){
        if (c === '0') {
            cur = 0;
        } else {
            cur++;
            ans = (ans + cur) % mod;
        }
    }
    return ans;
}
