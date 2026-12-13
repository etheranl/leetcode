/**
 * @desc see:https://leetcode.com/problems/merge-similar-items/description/
 */

/**
 * @param {number[][]} items1
 * @param {number[][]} items2
 * @return {number[][]}
 */
function mergeSimilarItems(items1, items2) {
    const count = new Array(1001).fill(0);
    for (const [v, w] of items1){
        count[v] += w;
    }
    for (const [v, w] of items2){
        count[v] += w;
    }
    return [
        ...count.entries()
    ].filter((v)=>v[1] !== 0);
}
