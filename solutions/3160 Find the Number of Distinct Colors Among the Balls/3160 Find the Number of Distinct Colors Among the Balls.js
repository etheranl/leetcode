/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/description/
 */

/**
 * @param {number} limit
 * @param {number[][]} queries
 * @return {number[]}
 */
function queryResults(limit, queries) {
    const g = new Map();
    const cnt = new Map();
    const ans = [];
    for (const [x, y] of queries){
        cnt.set(y, (cnt.get(y) ?? 0) + 1);
        if (g.has(x)) {
            const v = g.get(x);
            cnt.set(v, cnt.get(v) - 1);
            if (cnt.get(v) === 0) {
                cnt.delete(v);
            }
        }
        g.set(x, y);
        ans.push(cnt.size);
    }
    return ans;
}
