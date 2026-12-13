/**
 * @desc see:https://leetcode.com/problems/smallest-common-region/description/
 */

function findSmallestRegion(regions, region1, region2) {
    const g = {};
    for (const r of regions){
        const x = r[0];
        for (const y of r.slice(1)){
            g[y] = x;
        }
    }
    const s = new Set();
    for(let x = region1; x !== undefined; x = g[x]){
        s.add(x);
    }
    let x = region2;
    while(g[x] !== undefined && !s.has(x)){
        x = g[x];
    }
    return x;
}
