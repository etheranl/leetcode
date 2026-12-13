/**
 * @desc see:https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/
 */

/**
 * @param {number[]} arr
 * @param {number} m
 * @param {number} k
 * @return {boolean}
 */
function containsPattern(arr, m, k) {
    if (arr.length < m * k) {
        return false;
    }
    const target = (k - 1) * m;
    let cnt = 0;
    for(let i = m; i < arr.length; ++i){
        if (arr[i] === arr[i - m]) {
            if (++cnt === target) {
                return true;
            }
        } else {
            cnt = 0;
        }
    }
    return false;
}
