/**
 * @desc see:https://leetcode.com/problems/intersection-of-multiple-arrays/description/
 */

/**
 * @param {number[][]} nums
 * @return {number[]}
 */
function intersection(nums) {
    const cnt = new Array(1001).fill(0);
    for (const arr of nums){
        for (const x of arr){
            cnt[x]++;
        }
    }
    const ans = [];
    for(let x = 0; x < 1001; x++){
        if (cnt[x] === nums.length) {
            ans.push(x);
        }
    }
    return ans;
}
