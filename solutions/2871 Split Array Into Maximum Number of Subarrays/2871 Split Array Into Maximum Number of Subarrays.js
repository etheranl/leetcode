/**
 * @desc see:https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubarrays(nums) {
    let [ans, score] = [
        1,
        -1
    ];
    for (const num of nums){
        score &= num;
        if (score === 0) {
            --score;
            ++ans;
        }
    }
    return ans == 1 ? 1 : ans - 1;
}
