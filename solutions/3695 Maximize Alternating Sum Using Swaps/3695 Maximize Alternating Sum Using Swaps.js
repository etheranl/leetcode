/**
 * @desc see:https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} swaps
 * @return {number}
 */
var maxAlternatingSum = function(nums, swaps) {
    const n = nums.length;
    const parent = new Int32Array(n);
    const rank = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;

    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    for (let i = 0; i < swaps.length; i++) {
        let a = find(swaps[i][0]);
        let b = find(swaps[i][1]);
        if (a !== b) {
            if (rank[a] < rank[b]) {
                parent[a] = b;
            } else if (rank[a] > rank[b]) {
                parent[b] = a;
            } else {
                parent[b] = a;
                rank[a]++;
            }
        }
    }

    const sz = new Int32Array(n);
    for (let i = 0; i < n; i++) sz[find(i)]++;

    let ans = 0;
    const groups = new Map();
    const odds = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const r = find(i);
        if (sz[r] === 1) {
            ans += (i & 1) ? -nums[i] : nums[i];
        } else {
            if (i & 1) odds[r]++;
            let g = groups.get(r);
            if (!g) {
                g = [];
                groups.set(r, g);
            }
            g.push(nums[i]);
        }
    }

    for (const [r, g] of groups) {
        g.sort((a, b) => a - b);
        const odd = odds[r];
        for (let i = 0; i < odd; i++) ans -= g[i];
        for (let i = odd; i < g.length; i++) ans += g[i];
    }
    return ans;
};
