/**
 * @desc see:https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} andValues
 * @return {number}
 */
function minimumValueSum(nums, andValues) {
    const [n, m] = [
        nums.length,
        andValues.length
    ];
    const f = new Map();
    const dfs = (i, j, a)=>{
        if (n - i < m - j) {
            return Infinity;
        }
        if (j === m) {
            return i === n ? 0 : Infinity;
        }
        a &= nums[i];
        if (a < andValues[j]) {
            return Infinity;
        }
        const key = BigInt(i) << 36n | BigInt(j) << 32n | BigInt(a);
        if (f.has(key)) {
            return f.get(key);
        }
        let ans = dfs(i + 1, j, a);
        if (a === andValues[j]) {
            ans = Math.min(ans, dfs(i + 1, j + 1, -1) + nums[i]);
        }
        f.set(key, ans);
        return ans;
    };
    const ans = dfs(0, 0, -1);
    return ans >= Infinity ? -1 : ans;
}
