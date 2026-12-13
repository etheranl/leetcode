/**
 * @desc see:https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumK(nums) {
    const check = (k)=>{
        let t = 0;
        for (const x of nums){
            t += Math.floor((x + k - 1) / k);
        }
        return t <= k * k;
    };
    let l = 1, r = 100000;
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
