/**
 * @desc see:https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/
 */

const LIMIT = 1e9;
const GOOD = (()=>{
    const cnt = new Map();
    const cubes = Array.from({
        length: 1001
    }, (_1, i)=>i * i * i);
    for(let a = 1; a <= 1000; a++){
        for(let b = a; b <= 1000; b++){
            const x = cubes[a] + cubes[b];
            if (x > LIMIT) break;
            cnt.set(x, (cnt.get(x) ?? 0) + 1);
        }
    }
    const res = [];
    for (const [x, v] of cnt.entries()){
        if (v > 1) res.push(x);
    }
    res.sort((a, b)=>a - b);
    return res;
})();
/**
 * @param {number} n
 * @return {number[]}
 */
function findGoodIntegers(n) {
    const idx = _sortedLastIndex(GOOD, n);
    return GOOD.slice(0, idx);
}

function _sortedLastIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] <= x) l = m + 1; else r = m; } return l; }
