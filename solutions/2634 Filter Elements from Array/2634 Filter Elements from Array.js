/**
 * @desc see:https://leetcode.com/problems/filter-elements-from-array/description/
 */

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
function filter(arr, fn) {
    const ans = [];
    for(let i = 0; i < arr.length; ++i){
        if (fn(arr[i], i)) {
            ans.push(arr[i]);
        }
    }
    return ans;
}
