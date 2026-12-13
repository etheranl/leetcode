/**
 * @desc see:https://leetcode.com/problems/partition-string/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function partitionString(s) {
    const vis = new Set();
    const ans = [];
    let t = '';
    for (const c of s){
        t += c;
        if (!vis.has(t)) {
            vis.add(t);
            ans.push(t);
            t = '';
        }
    }
    return ans;
}
