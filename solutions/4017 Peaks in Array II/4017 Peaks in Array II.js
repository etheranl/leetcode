/**
 * @desc see:https://leetcode.com/problems/peaks-in-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countOfPeaks = function(nums, queries) {
    const n = nums.length;
    const bit1 = new Int32Array(n + 1);
    const bit2 = new Float64Array(n + 1);
    const maxPow = 1 << (31 - Math.clz32(n));

    const add1 = (i, val) => {
        for (let x = i + 1; x <= n; x += x & -x) bit1[x] += val;
    };
    const query1 = (i) => {
        let total = 0;
        for (let x = i + 1; x > 0; x -= x & -x) total += bit1[x];
        return total;
    };
    const kth1 = (k) => {
        if (k <= 0) return -1;
        let total = 0;
        let pos = 0;
        for (let step = maxPow; step > 0; step >>= 1) {
            if (pos + step <= n && total + bit1[pos + step] < k) {
                total += bit1[pos + step];
                pos += step;
            }
        }
        return pos;
    };

    const add2 = (i, val) => {
        for (let x = i + 1; x <= n; x += x & -x) bit2[x] += val;
    };
    const query2 = (i) => {
        let total = 0;
        for (let x = i + 1; x > 0; x -= x & -x) total += bit2[x];
        return total;
    };

    const count = (x) => (x * (x - 1)) / 2;

    const lookup = new Uint8Array(n);
    let prev = -1;
    for (let i = 1; i < n - 1; i++) {
        if (nums[i - 1] < nums[i] && nums[i] > nums[i + 1]) {
            lookup[i] = 1;
            add1(i, 1);
            if (prev >= 0) add2(prev, count(i - prev));
            prev = i;
        }
    }

    const update = (i) => {
        if (i <= 0 || i >= n - 1) return;
        const x = nums[i - 1] < nums[i] && nums[i] > nums[i + 1] ? 1 : 0;
        if (lookup[i] === x) return;
        const d = x - lookup[i];
        lookup[i] = x;
        add1(i, d);
        const j = kth1(query1(i - 1));
        if (j >= 0) add2(j, d * count(i - j));
        const k = kth1(query1(i) + 1);
        if (k < n) add2(i, d * count(k - i));
        if (j >= 0 && k < n) add2(j, -d * count(k - j));
    };

    const result = [];
    for (let qIdx = 0; qIdx < queries.length; qIdx++) {
        const q = queries[qIdx];
        if (q[0] === 1) {
            const l = q[1];
            const r = q[2];
            const base = query1(l);
            const cnt = query1(r - 1) - base;
            if (cnt === 0) {
                result.push(0);
                continue;
            }
            const left = kth1(base + 1);
            const right = kth1(base + cnt);
            result.push(
                count(r - l) -
                (count(left - l) + (query2(right - 1) - query2(left - 1)) + count(r - right))
            );
        } else {
            const idx = q[1];
            nums[idx] = q[2];
            update(idx - 1);
            update(idx);
            update(idx + 1);
        }
    }
    return result;
};
