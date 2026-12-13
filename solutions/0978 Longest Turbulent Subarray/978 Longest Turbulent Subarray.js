/**
 * @desc see:https://leetcode.com/problems/longest-turbulent-subarray/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function maxTurbulenceSize(arr) {
    let f = 1;
    let g = 1;
    let ans = 1;
    for(let i = 1; i < arr.length; ++i){
        const ff = arr[i - 1] < arr[i] ? g + 1 : 1;
        const gg = arr[i - 1] > arr[i] ? f + 1 : 1;
        f = ff;
        g = gg;
        ans = Math.max(ans, f, g);
    }
    return ans;
}
