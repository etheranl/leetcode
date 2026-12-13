/**
 * @desc see:https://leetcode.com/problems/optimal-partition-of-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function partitionString(s) {
    let [ans, mask] = [
        1,
        0
    ];
    for (const c of s){
        const x = c.charCodeAt(0) - 97;
        if (mask >> x & 1) {
            ++ans;
            mask = 0;
        }
        mask |= 1 << x;
    }
    return ans;
}
