/**
 * @desc see:https://leetcode.com/problems/couples-holding-hands/description/
 */

/**
 * @param {number[]} row
 * @return {number}
 */
function minSwapsCouples(row) {
    const n = row.length >> 1;
    const p = Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for(let i = 0; i < n << 1; i += 2){
        const a = row[i] >> 1;
        const b = row[i + 1] >> 1;
        p[find(a)] = find(b);
    }
    let ans = n;
    for(let i = 0; i < n; ++i){
        if (i === find(i)) {
            --ans;
        }
    }
    return ans;
}
