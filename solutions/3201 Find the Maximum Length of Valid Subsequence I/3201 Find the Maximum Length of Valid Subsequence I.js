/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumLength(nums) {
    const k = 2;
    const f = Array.from({
        length: k
    }, ()=>Array(k).fill(0));
    let ans = 0;
    for (let x of nums){
        x %= k;
        for(let j = 0; j < k; ++j){
            const y = (j - x + k) % k;
            f[x][y] = f[y][x] + 1;
            ans = Math.max(ans, f[x][y]);
        }
    }
    return ans;
}
