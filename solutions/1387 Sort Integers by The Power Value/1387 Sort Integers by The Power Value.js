/**
 * @desc see:https://leetcode.com/problems/sort-integers-by-the-power-value/description/
 */

/**
 * @param {number} lo
 * @param {number} hi
 * @param {number} k
 * @return {number}
 */
function getKth(lo, hi, k) {
    const f = (x)=>{
        let ans = 0;
        for(; x !== 1; ++ans){
            if (x % 2 === 0) {
                x >>= 1;
            } else {
                x = x * 3 + 1;
            }
        }
        return ans;
    };
    const nums = new Array(hi - lo + 1).fill(0).map((_, i)=>i + lo);
    nums.sort((a, b)=>{
        const fa = f(a), fb = f(b);
        return fa === fb ? a - b : fa - fb;
    });
    return nums[k - 1];
}
