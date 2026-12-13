/**
 * @desc see:https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
function closestToTarget(arr, target) {
    let ans = Math.abs(arr[0] - target);
    let pre = new Set();
    pre.add(arr[0]);
    for (const x of arr){
        const cur = new Set();
        cur.add(x);
        for (const y of pre){
            cur.add(x & y);
        }
        for (const y of cur){
            ans = Math.min(ans, Math.abs(y - target));
        }
        pre = cur;
    }
    return ans;
}
