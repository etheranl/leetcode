/**
 * @desc see:https://leetcode.com/problems/smallest-string-with-swaps/description/
 */

/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
function smallestStringWithSwaps(s, pairs) {
    const n = s.length;
    const p = new Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    const d = new Array(n).fill(0).map(()=>[]);
    for (const [a, b] of pairs){
        p[find(a)] = find(b);
    }
    for(let i = 0; i < n; ++i){
        d[find(i)].push(s[i]);
    }
    for (const e of d){
        e.sort((a, b)=>b.charCodeAt(0) - a.charCodeAt(0));
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        ans.push(d[find(i)].pop());
    }
    return ans.join('');
}
