/**
 * @desc see:https://leetcode.com/problems/find-the-peaks/description/
 */

/**
 * @param {number[]} mountain
 * @return {number[]}
 */
function findPeaks(mountain) {
    const ans = [];
    for(let i = 1; i < mountain.length - 1; ++i){
        if (mountain[i - 1] < mountain[i] && mountain[i + 1] < mountain[i]) {
            ans.push(i);
        }
    }
    return ans;
}
