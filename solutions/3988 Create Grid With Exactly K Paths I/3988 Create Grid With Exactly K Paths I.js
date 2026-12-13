/**
 * @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var createGrid = function(m, n, k) {
    const PATTERNS = [
        [],
        [['.']],
        [['..', '..']],
        [['..', '..', '..'], ['...', '...']],
        [['..', '..', '..', '..'], ['....', '....'], ['..#', '...', '#..']],
    ];
    for (const p of PATTERNS[k]) {
        const pm = p.length;
        const pn = p[0].length;
        if (pm > m || pn > n) continue;
        const r0 = m - pm;
        const c0 = n - pn;
        const grid = Array.from({ length: m }, () => Array(n).fill('#'));
        for (let j = 0; j <= c0; j++) {
            grid[0][j] = '.';
        }
        for (let i = 0; i <= r0; i++) {
            grid[i][c0] = '.';
        }
        for (let i = 0; i < pm; i++) {
            for (let j = 0; j < pn; j++) {
                grid[r0 + i][c0 + j] = p[i][j];
            }
        }
        return grid.map(row => row.join(''));
    }
    return [];
};
