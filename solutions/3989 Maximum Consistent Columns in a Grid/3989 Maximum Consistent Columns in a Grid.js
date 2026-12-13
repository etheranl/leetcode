/**
 * @desc see:https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} limit
 * @return {number}
 */
var maxConsistentColumns = function(grid, limit) {
    const m = grid.length;
    const n = grid[0].length;
    const words = (n + 31) >>> 5;
    const lookup = new Uint32Array(n * words);
    lookup.fill(0xFFFFFFFF);
    const idxs = new Array(n);
    for (let j = 0; j < n; j++) idxs[j] = j;
    const prefix = new Uint32Array((n + 1) * words);

    for (let i = 0; i < m; i++) {
        const row = grid[i];
        idxs.sort((a, b) => row[a] - row[b]);
        for (let p = 0; p < n; p++) {
            const prevOff = p * words;
            const curOff = prevOff + words;
            for (let w = 0; w < words; w++) {
                prefix[curOff + w] = prefix[prevOff + w];
            }
            const col = idxs[p];
            prefix[curOff + (col >>> 5)] |= 1 << (col & 31);
        }
        let l = 0;
        let r = 0;
        for (let p = 0; p < n; p++) {
            const col = idxs[p];
            const v = row[col];
            while (l < n && row[idxs[l]] < v - limit) l++;
            while (r < n && row[idxs[r]] <= v + limit) r++;
            const lo = l * words;
            const ro = r * words;
            const co = col * words;
            for (let w = 0; w < words; w++) {
                lookup[co + w] &= prefix[ro + w] ^ prefix[lo + w];
            }
        }
    }

    const dp = new Int32Array(n);
    let ans = 0;
    for (let j = 0; j < n; j++) {
        let mx = 0;
        const fullW = j >>> 5;
        const rem = j & 31;
        const base = j * words;
        for (let w = 0; w <= fullW; w++) {
            let mask = lookup[base + w];
            if (w === fullW) {
                mask &= rem === 0 ? 0 : (0xFFFFFFFF >>> (32 - rem));
            }
            while (mask !== 0) {
                const lsb = mask & -mask;
                const k = (w << 5) + (31 - Math.clz32(lsb));
                if (dp[k] > mx) mx = dp[k];
                mask ^= lsb;
            }
        }
        dp[j] = mx + 1;
        if (dp[j] > ans) ans = dp[j];
    }
    return ans;
};
