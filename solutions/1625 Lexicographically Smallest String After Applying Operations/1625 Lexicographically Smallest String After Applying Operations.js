/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/description/
 */

/**
 * @param {string} s
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
function findLexSmallestString(s, a, b) {
    const q = [
        s
    ];
    const vis = new Set([
        s
    ]);
    let ans = s;
    let i = 0;
    while(i < q.length){
        s = q[i++];
        if (ans > s) {
            ans = s;
        }
        const t1 = s.split('').map((c, j)=>j & 1 ? String((Number(c) + a) % 10) : c).join('');
        const t2 = s.slice(-b) + s.slice(0, -b);
        for (const t of [
            t1,
            t2
        ]){
            if (!vis.has(t)) {
                vis.add(t);
                q.push(t);
            }
        }
    }
    return ans;
}
