/**
 * @desc see:https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/
 */

function minimumSplits(nums) {
    let ans = 1;
    let g = 0;
    for (const x of nums){
        g = gcd(g, x);
        if (g == 1) {
            ++ans;
            g = x;
        }
    }
    return ans;
}
function gcd(a, b) {
    return b ? gcd(b, a % b) : a;
}
