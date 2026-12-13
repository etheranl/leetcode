/**
 * @desc see:https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
function findLeastNumOfUniqueInts(arr, k) {
    const cnt = new Map();
    for (const x of arr){
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const nums = [
        ...cnt.values()
    ].sort((a, b)=>a - b);
    for(let i = 0; i < nums.length; ++i){
        k -= nums[i];
        if (k < 0) {
            return nums.length - i;
        }
    }
    return 0;
}
