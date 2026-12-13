/**
 * @desc see:https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findLonely(nums) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    const ans = [];
    for (const [x, v] of cnt){
        if (v === 1 && !cnt.has(x - 1) && !cnt.has(x + 1)) {
            ans.push(x);
        }
    }
    return ans;
}
