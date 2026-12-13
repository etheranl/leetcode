/**
 * @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} indexDifference
 * @param {number} valueDifference
 * @return {number[]}
 */
function findIndices(nums, indexDifference, valueDifference) {
    let [mi, mx] = [
        0,
        0
    ];
    for(let i = indexDifference; i < nums.length; ++i){
        const j = i - indexDifference;
        if (nums[j] < nums[mi]) {
            mi = j;
        }
        if (nums[j] > nums[mx]) {
            mx = j;
        }
        if (nums[i] - nums[mi] >= valueDifference) {
            return [
                mi,
                i
            ];
        }
        if (nums[mx] - nums[i] >= valueDifference) {
            return [
                mx,
                i
            ];
        }
    }
    return [
        -1,
        -1
    ];
}
