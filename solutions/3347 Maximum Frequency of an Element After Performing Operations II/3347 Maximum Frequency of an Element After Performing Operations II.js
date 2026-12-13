/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} numOperations
 * @return {number}
 */
function maxFrequency(nums, k, numOperations) {
    const cnt = {};
    const d = {};
    for (const x of nums){
        cnt[x] = (cnt[x] || 0) + 1;
        d[x] = d[x] || 0;
        d[x - k] = (d[x - k] || 0) + 1;
        d[x + k + 1] = (d[x + k + 1] || 0) - 1;
    }
    let [ans, s] = [
        0,
        0
    ];
    const keys = Object.keys(d).map(Number).sort((a, b)=>a - b);
    for (const x of keys){
        s += d[x];
        ans = Math.max(ans, Math.min(s, (cnt[x] || 0) + numOperations));
    }
    return ans;
}
