/**
 * @desc see:https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function averageValue(nums) {
    let s = 0;
    let n = 0;
    for (const x of nums){
        if (x % 6 === 0) {
            s += x;
            ++n;
        }
    }
    return n === 0 ? 0 : ~~(s / n);
}
