/**
 * @desc see:https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minElement(nums) {
    let ans = 100;
    for (let x of nums){
        let y = 0;
        for(; x; x = Math.floor(x / 10)){
            y += x % 10;
        }
        ans = Math.min(ans, y);
    }
    return ans;
}
