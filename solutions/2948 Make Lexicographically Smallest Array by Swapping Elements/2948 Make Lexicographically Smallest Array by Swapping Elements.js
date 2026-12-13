/**
 * @desc see:https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number[]}
 */
function lexicographicallySmallestArray(nums, limit) {
    const n = nums.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>nums[i] - nums[j]);
    const ans = Array(n).fill(0);
    for(let i = 0; i < n;){
        let j = i + 1;
        while(j < n && nums[idx[j]] - nums[idx[j - 1]] <= limit){
            j++;
        }
        const t = idx.slice(i, j).sort((a, b)=>a - b);
        for(let k = i; k < j; k++){
            ans[t[k - i]] = nums[idx[k]];
        }
        i = j;
    }
    return ans;
}
