/**
 * @desc see:https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/description/
 */

/**
 * @param {string} seq
 * @return {number[]}
 */
function maxDepthAfterSplit(seq) {
    const n = seq.length;
    const ans = new Array(n);
    for(let i = 0, x = 0; i < n; ++i){
        if (seq[i] === '(') {
            ans[i] = x++ & 1;
        } else {
            ans[i] = --x & 1;
        }
    }
    return ans;
}
