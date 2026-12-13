/**
 * @desc see:https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function gcdSum(nums) {
    const n = nums.length;
    const prefixGcd = new Array(n);
    let mx = 0;
    for(let i = 0; i < n; i++){
        const x = nums[i];
        mx = Math.max(mx, x);
        prefixGcd[i] = gcd(x, mx);
    }
    prefixGcd.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < n >> 1; i++){
        ans += gcd(prefixGcd[i], prefixGcd[n - i - 1]);
    }
    return ans;
}
function gcd(a, b) {
    while(b !== 0){
        const t = a % b;
        a = b;
        b = t;
    }
    return a;
}
