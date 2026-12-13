/**
 * @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function resultArray(nums) {
    const arr1 = [
        nums[0]
    ];
    const arr2 = [
        nums[1]
    ];
    for (const x of nums.slice(2)){
        if (arr1.at(-1) > arr2.at(-1)) {
            arr1.push(x);
        } else {
            arr2.push(x);
        }
    }
    return arr1.concat(arr2);
}
