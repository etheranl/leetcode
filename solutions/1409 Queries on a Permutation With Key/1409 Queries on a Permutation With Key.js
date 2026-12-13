/**
 * @desc see:https://leetcode.com/problems/queries-on-a-permutation-with-key/description/
 */

/**
 * @param {number[]} queries
 * @param {number} m
 * @return {number[]}
 */
function processQueries(queries, m) {
    const p = Array.from({
        length: m
    }, (_, i)=>i + 1);
    const ans = [];
    for (const v of queries){
        const j = p.indexOf(v);
        ans.push(j);
        p.splice(j, 1);
        p.unshift(v);
    }
    return ans;
}
