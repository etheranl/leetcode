/**
 * @desc see:https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function rearrangeArray(nums) {
    const mx = Math.max(...nums);
    const cnt = new Array(mx + 1).fill(0);
    for (const x of nums){
        cnt[x]++;
    }
    const ans = [];
    while(ans.length < nums.length){
        for(let x = 1; x <= mx; x++){
            if (cnt[x]) {
                ans.push(x);
                cnt[x]--;
            }
        }
    }
    return ans;
}
