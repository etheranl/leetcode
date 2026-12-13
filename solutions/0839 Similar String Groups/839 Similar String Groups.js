/**
 * @desc see:https://leetcode.com/problems/similar-string-groups/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array.from({
            length: n
        }, (_, i)=>i);
        this.size = Array(n).fill(1);
    }
    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
}
/**
 * @param {string[]} strs
 * @return {number}
 */
function numSimilarGroups(strs) {
    const n = strs.length;
    const m = strs[0].length;
    const uf = new UnionFind(n);
    let cnt = n;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            let diff = 0;
            for(let k = 0; k < m; ++k){
                if (strs[i][k] !== strs[j][k]) {
                    diff++;
                }
            }
            if (diff <= 2 && uf.union(i, j)) {
                cnt--;
            }
        }
    }
    return cnt;
}
