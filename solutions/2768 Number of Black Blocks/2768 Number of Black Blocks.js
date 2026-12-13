/**
 * @desc see:https://leetcode.com/problems/number-of-black-blocks/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} coordinates
 * @return {number[]}
 */
function countBlackBlocks(m, n, coordinates) {
    const cnt = new Map();
    const dirs = [
        0,
        0,
        -1,
        -1,
        0
    ];
    for (const [x, y] of coordinates){
        for(let k = 0; k < 4; ++k){
            const [i, j] = [
                x + dirs[k],
                y + dirs[k + 1]
            ];
            if (i >= 0 && i < m - 1 && j >= 0 && j < n - 1) {
                const key = i * n + j;
                cnt.set(key, (cnt.get(key) || 0) + 1);
            }
        }
    }
    const ans = Array(5).fill(0);
    ans[0] = (m - 1) * (n - 1);
    for (const [_, x] of cnt){
        ++ans[x];
        --ans[0];
    }
    return ans;
}
