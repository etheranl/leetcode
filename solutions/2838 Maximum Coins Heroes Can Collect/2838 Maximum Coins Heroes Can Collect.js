/**
 * @desc see:https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/
 */

function maximumCoins(heroes, monsters, coins) {
    const m = monsters.length;
    const idx = Array.from({
        length: m
    }, (_, i)=>i);
    idx.sort((i, j)=>monsters[i] - monsters[j]);
    const s = Array(m + 1).fill(0);
    for(let i = 0; i < m; ++i){
        s[i + 1] = s[i] + coins[idx[i]];
    }
    const search = (x)=>{
        let l = 0;
        let r = m;
        while(l < r){
            const mid = l + r >> 1;
            if (monsters[idx[mid]] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    return heroes.map((h)=>s[search(h)]);
}
