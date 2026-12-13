/**
 * @desc see:https://leetcode.com/problems/distribute-repeating-integers/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} quantity
 * @return {boolean}
 */
function canDistribute(nums, quantity) {
    const m = quantity.length;
    const s = new Array(1 << m).fill(0);
    for(let i = 1; i < 1 << m; ++i){
        for(let j = 0; j < m; ++j){
            if (i >> j & 1) {
                s[i] = s[i ^ 1 << j] + quantity[j];
                break;
            }
        }
    }
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    const n = cnt.size;
    const arr = [];
    for (const [_, v] of cnt){
        arr.push(v);
    }
    const f = new Array(n).fill(false).map(()=>new Array(1 << m).fill(false));
    for(let i = 0; i < n; ++i){
        f[i][0] = true;
    }
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < 1 << m; ++j){
            if (i > 0 && f[i - 1][j]) {
                f[i][j] = true;
                continue;
            }
            for(let k = j; k > 0; k = k - 1 & j){
                const ok1 = i == 0 && j == k || i > 0 && f[i - 1][j ^ k];
                const ok2 = s[k] <= arr[i];
                if (ok1 && ok2) {
                    f[i][j] = true;
                    break;
                }
            }
        }
    }
    return f[n - 1][(1 << m) - 1];
}
