/**
 * @desc see:https://leetcode.com/problems/mice-and-cheese/description/
 */

/**
 * @param {number[]} reward1
 * @param {number[]} reward2
 * @param {number} k
 * @return {number}
 */
function miceAndCheese(reward1, reward2, k) {
    const n = reward1.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>reward1[j] - reward2[j] - (reward1[i] - reward2[i]));
    let ans = 0;
    for(let i = 0; i < k; ++i){
        ans += reward1[idx[i]];
    }
    for(let i = k; i < n; ++i){
        ans += reward2[idx[i]];
    }
    return ans;
}
