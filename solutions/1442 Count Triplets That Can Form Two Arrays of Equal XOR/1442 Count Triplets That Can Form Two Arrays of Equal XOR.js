/**
 * @desc see:https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function countTriplets(arr) {
    const n = arr.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let s = arr[i];
        for(let k = i + 1; k < n; ++k){
            s ^= arr[k];
            if (s === 0) {
                ans += k - i;
            }
        }
    }
    return ans;
}
