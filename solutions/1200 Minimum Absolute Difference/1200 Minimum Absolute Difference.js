/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-difference/description/
 */

/**
 * @param {number[]} arr
 * @return {number[][]}
 */
function minimumAbsDifference(arr) {
    arr.sort((a, b)=>a - b);
    let mi = 1 << 30;
    const n = arr.length;
    for(let i = 0; i < n - 1; ++i){
        mi = Math.min(mi, arr[i + 1] - arr[i]);
    }
    const ans = [];
    for(let i = 0; i < n - 1; ++i){
        if (arr[i + 1] - arr[i] === mi) {
            ans.push([
                arr[i],
                arr[i + 1]
            ]);
        }
    }
    return ans;
}
