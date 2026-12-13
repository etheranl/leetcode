/**
 * @desc see:https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} hFences
 * @param {number[]} vFences
 * @return {number}
 */
function maximizeSquareArea(m, n, hFences, vFences) {
    const f = (nums, k)=>{
        nums.push(1, k);
        nums.sort((a, b)=>a - b);
        const s = new Set();
        for(let i = 0; i < nums.length; ++i){
            for(let j = 0; j < i; ++j){
                s.add(nums[i] - nums[j]);
            }
        }
        return s;
    };
    const hs = f(hFences, m);
    const vs = f(vFences, n);
    let ans = 0;
    for (const h of hs){
        if (vs.has(h)) {
            ans = Math.max(ans, h);
        }
    }
    return ans ? Number(BigInt(ans) ** 2n % 1000000007n) : -1;
}
