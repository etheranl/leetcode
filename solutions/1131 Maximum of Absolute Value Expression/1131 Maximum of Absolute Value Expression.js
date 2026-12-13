/**
 * @desc see:https://leetcode.com/problems/maximum-of-absolute-value-expression/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
function maxAbsValExpr(arr1, arr2) {
    const dirs = [
        1,
        -1,
        -1,
        1,
        1
    ];
    const inf = 1 << 30;
    let ans = -inf;
    for(let k = 0; k < 4; ++k){
        const [a, b] = [
            dirs[k],
            dirs[k + 1]
        ];
        let mx = -inf;
        let mi = inf;
        for(let i = 0; i < arr1.length; ++i){
            const [x, y] = [
                arr1[i],
                arr2[i]
            ];
            mx = Math.max(mx, a * x + b * y + i);
            mi = Math.min(mi, a * x + b * y + i);
            ans = Math.max(ans, mx - mi);
        }
    }
    return ans;
}
