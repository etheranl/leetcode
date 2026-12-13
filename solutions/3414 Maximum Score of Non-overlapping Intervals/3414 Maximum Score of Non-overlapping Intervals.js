/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var maximumWeight = function(intervals) {
    const n = intervals.length;
    const arr = new Array(n);
    for (let i = 0; i < n; i++) {
        const e = intervals[i];
        arr[i] = [e[0], e[1], e[2], i];
    }
    arr.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    const nxt = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const target = arr[i][1];
        let l = i + 1;
        let r = n;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid][0] > target) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        nxt[i] = l;
    }

    const insertSorted = (a, x) => {
        const m = a.length;
        const b = new Array(m + 1);
        let i = 0;
        while (i < m && a[i] < x) {
            b[i] = a[i];
            i++;
        }
        b[i] = x;
        while (i < m) {
            b[i + 1] = a[i];
            i++;
        }
        return b;
    };

    const less = (a, b) => {
        const m = a.length < b.length ? a.length : b.length;
        for (let i = 0; i < m; i++) {
            if (a[i] !== b[i]) return a[i] < b[i];
        }
        return a.length < b.length;
    };

    const empty = [];
    const f = Array.from({ length: n + 1 }, () => [0, 0, 0, 0, 0]);
    const g = Array.from({ length: n + 1 }, () => [empty, empty, empty, empty, empty]);

    for (let i = n - 1; i >= 0; i--) {
        const ni = nxt[i];
        const w = arr[i][2];
        const idx = arr[i][3];
        for (let k = 1; k <= 4; k++) {
            const s1 = f[i + 1][k];
            const a1 = g[i + 1][k];
            const s2 = f[ni][k - 1] + w;
            if (s2 > s1) {
                f[i][k] = s2;
                g[i][k] = insertSorted(g[ni][k - 1], idx);
            } else if (s2 === s1) {
                const a2 = insertSorted(g[ni][k - 1], idx);
                if (less(a2, a1)) {
                    f[i][k] = s2;
                    g[i][k] = a2;
                } else {
                    f[i][k] = s1;
                    g[i][k] = a1;
                }
            } else {
                f[i][k] = s1;
                g[i][k] = a1;
            }
        }
    }
    return g[0][4];
};
