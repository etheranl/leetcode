/**
 * @desc see:https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minInversionCount = function(nums, k) {
    if (k <= 1) return 0;
    const n = nums.length;
    const sorted = nums.slice().sort((a, b) => a - b);
    const valToIdx = new Map();
    let m = 0;
    for (let i = 0; i < n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) {
            valToIdx.set(sorted[i], ++m);
        }
    }

    const bit = new Int32Array(m + 1);
    const add = (i, delta) => {
        for (; i <= m; i += i & -i) bit[i] += delta;
    };
    const query = (i) => {
        let s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    };

    let ans = Infinity;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
        const idx = valToIdx.get(nums[i]);
        const curSize = i < k - 1 ? i : k - 1;
        cnt += curSize - query(idx);
        add(idx, 1);
        if (i < k - 1) continue;
        if (cnt < ans) ans = cnt;
        const outIdx = valToIdx.get(nums[i - k + 1]);
        cnt -= query(outIdx - 1);
        add(outIdx, -1);
    }
    return ans;
};
