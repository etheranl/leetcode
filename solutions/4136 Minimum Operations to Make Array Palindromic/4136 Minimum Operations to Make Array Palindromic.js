/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const p = new Map();
    const find = (x)=>{
        if (!p.has(x)) {
            p.set(x, x);
        }
        if (p.get(x) !== x) {
            p.set(x, find(p.get(x)));
        }
        return p.get(x);
    };
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i < n / 2; i++){
        const x = nums[i], y = nums[n - i - 1];
        if (x !== y) {
            const px = find(x), py = find(y);
            if (px !== py) {
                p.set(px, py);
                ans++;
            }
        }
    }
    return ans;
}
