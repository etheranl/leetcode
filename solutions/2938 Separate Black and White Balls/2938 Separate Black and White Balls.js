/**
 * @desc see:https://leetcode.com/problems/separate-black-and-white-balls/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumSteps(s) {
    const n = s.length;
    let [ans, cnt] = [
        0,
        0
    ];
    for(let i = n - 1; ~i; --i){
        if (s[i] === '1') {
            ++cnt;
            ans += n - i - cnt;
        }
    }
    return ans;
}
