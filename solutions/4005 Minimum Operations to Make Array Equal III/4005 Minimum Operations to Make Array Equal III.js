/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/
 */

var minOperations = function(nums) {
    const n = nums.length;
    const buckets = Array.from({ length: 32 }, () => new Map());
    const totals = new Int32Array(32);
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        const l = 32 - Math.clz32(x);
        buckets[l].set(x, (buckets[l].get(x) || 0) + 1);
        totals[l]++;
    }
    if (totals[1] === n) return 0;

    const candidates = [];
    for (let l = 2; l < 32; l++) {
        if (totals[l] === 0) continue;
        const total = totals[l];
        for (const [x, c] of buckets[l]) {
            if (c * 2 > total) {
                candidates.push(x);
                break;
            }
        }
    }

    let result = n;
    for (let t = 0; t < candidates.length; t++) {
        const target = candidates[t];
        let c = 0;
        for (let i = 0; i < n; i++) {
            const x = nums[i];
            if (x === target) continue;
            if (x % target === 0 || target % x === 0) {
                c++;
            } else {
                c += 2;
            }
        }
        if (c < result) result = c;
    }
    return result;
};
