/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
function minOperations(nums, queries) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    const search = (x)=>{
        let l = 0;
        let r = n;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const ans = [];
    for (const x of queries){
        const i = search(x + 1);
        let t = s[n] - s[i] - (n - i) * x;
        const j = search(x);
        t += x * j - s[j];
        ans.push(t);
    }
    return ans;
}
