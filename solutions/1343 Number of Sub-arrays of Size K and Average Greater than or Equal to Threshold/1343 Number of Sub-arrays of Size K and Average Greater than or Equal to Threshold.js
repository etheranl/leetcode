/**
 * @desc see:https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} threshold
 * @return {number}
 */
function numOfSubarrays(arr, k, threshold) {
    threshold *= k;
    let s = arr.slice(0, k).reduce((acc, cur)=>acc + cur, 0);
    let ans = s >= threshold ? 1 : 0;
    for(let i = k; i < arr.length; ++i){
        s += arr[i] - arr[i - k];
        ans += s >= threshold ? 1 : 0;
    }
    return ans;
}
