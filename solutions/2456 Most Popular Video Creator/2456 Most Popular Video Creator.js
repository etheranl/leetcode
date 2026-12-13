/**
 * @desc see:https://leetcode.com/problems/most-popular-video-creator/description/
 */

/**
 * @param {string[]} creators
 * @param {string[]} ids
 * @param {number[]} views
 * @return {string[][]}
 */
function mostPopularCreator(creators, ids, views) {
    const cnt = new Map();
    const d = new Map();
    const n = ids.length;
    for(let k = 0; k < n; ++k){
        const [c, i, v] = [
            creators[k],
            ids[k],
            views[k]
        ];
        cnt.set(c, (cnt.get(c) ?? 0) + v);
        if (!d.has(c) || views[d.get(c)] < v || views[d.get(c)] === v && ids[d.get(c)] > i) {
            d.set(c, k);
        }
    }
    const mx = Math.max(...cnt.values());
    const ans = [];
    for (const [c, x] of cnt){
        if (x === mx) {
            ans.push([
                c,
                ids[d.get(c)]
            ]);
        }
    }
    return ans;
}
