/**
 * @desc see:https://leetcode.com/problems/separate-the-digits-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function separateDigits(nums) {
    const ans = [];
    for (let num of nums){
        const t = [];
        while(num){
            t.push(num % 10);
            num = Math.floor(num / 10);
        }
        ans.push(...t.reverse());
    }
    return ans;
}
