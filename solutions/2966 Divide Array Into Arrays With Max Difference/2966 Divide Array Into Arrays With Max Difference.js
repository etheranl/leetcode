/**
 * @desc see:https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[][]}
 */
function divideArray(nums, k) {
    nums.sort((a, b)=>a - b);
    const ans = [];
    for(let i = 0; i < nums.length; i += 3){
        const t = nums.slice(i, i + 3);
        if (t[2] - t[0] > k) {
            return [];
        }
        ans.push(t);
    }
    return ans;
}
