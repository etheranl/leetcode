/**
 * @desc see:https://leetcode.com/problems/number-of-beautiful-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countBeautifulPairs(nums) {
    const cnt = Array(10).fill(0);
    let ans = 0;
    for (let x of nums){
        for(let y = 0; y < 10; ++y){
            if (cnt[y] > 0 && gcd(x % 10, y) === 1) {
                ans += cnt[y];
            }
        }
        while(x > 9){
            x = Math.floor(x / 10);
        }
        ++cnt[x];
    }
    return ans;
}
function gcd(a, b) {
    if (b === 0) {
        return a;
    }
    return gcd(b, a % b);
}
