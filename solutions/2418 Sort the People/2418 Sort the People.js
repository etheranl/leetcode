/**
 * @desc see:https://leetcode.com/problems/sort-the-people/description/
 */

/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
function sortPeople(names, heights) {
    const n = names.length;
    const idx = new Array(n);
    for(let i = 0; i < n; ++i){
        idx[i] = i;
    }
    idx.sort((i, j)=>heights[j] - heights[i]);
    const ans = [];
    for (const i of idx){
        ans.push(names[i]);
    }
    return ans;
}
