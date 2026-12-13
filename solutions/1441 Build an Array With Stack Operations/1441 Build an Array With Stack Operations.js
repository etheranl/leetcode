/**
 * @desc see:https://leetcode.com/problems/build-an-array-with-stack-operations/description/
 */

/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */
function buildArray(target, n) {
    const ans = [];
    let cur = 1;
    for (const x of target){
        for(; cur < x; ++cur){
            ans.push('Push', 'Pop');
        }
        ans.push('Push');
        ++cur;
    }
    return ans;
}
