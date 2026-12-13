/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/
 */

/**
 * @param {number[]} target
 * @return {number}
 */
function minNumberOperations(target) {
    let f = target[0];
    for(let i = 1; i < target.length; ++i){
        if (target[i] > target[i - 1]) {
            f += target[i] - target[i - 1];
        }
    }
    return f;
}
