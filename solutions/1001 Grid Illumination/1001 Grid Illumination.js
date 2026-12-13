/**
 * @desc see:https://leetcode.com/problems/grid-illumination/description/
 */

/**
 * @param {number} n
 * @param {number[][]} lamps
 * @param {number[][]} queries
 * @return {number[]}
 */
function gridIllumination(n, lamps, queries) {
    const row = new Map();
    const col = new Map();
    const diag1 = new Map();
    const diag2 = new Map();
    const s = new Set();
    const f = (i, j)=>`${i},${j}`;
    for (const [i, j] of lamps){
        const k = f(i, j);
        if (s.has(k)) {
            continue;
        }
        s.add(k);
        row.set(i, (row.get(i) || 0) + 1);
        col.set(j, (col.get(j) || 0) + 1);
        diag1.set(i - j, (diag1.get(i - j) || 0) + 1);
        diag2.set(i + j, (diag2.get(i + j) || 0) + 1);
    }
    const ans = [];
    for (const [i, j] of queries){
        if (row.get(i) > 0 || col.get(j) > 0 || diag1.get(i - j) > 0 || diag2.get(i + j) > 0) {
            ans.push(1);
        } else {
            ans.push(0);
        }
        for(let x = i - 1; x <= i + 1; ++x){
            for(let y = j - 1; y <= j + 1; ++y){
                if (x < 0 || x >= n || y < 0 || y >= n || !s.has(f(x, y))) {
                    continue;
                }
                s.delete(f(x, y));
                row.set(x, row.get(x) - 1);
                col.set(y, col.get(y) - 1);
                diag1.set(x - y, diag1.get(x - y) - 1);
                diag2.set(x + y, diag2.get(x + y) - 1);
            }
        }
    }
    return ans;
}
