/**
 * @desc see:https://leetcode.com/problems/find-the-losers-of-the-circular-game/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
function circularGameLosers(n, k) {
    const vis = new Array(n).fill(false);
    const ans = [];
    for(let i = 0, p = 1; !vis[i]; p++){
        vis[i] = true;
        i = (i + p * k) % n;
    }
    for(let i = 0; i < vis.length; i++){
        if (!vis[i]) {
            ans.push(i + 1);
        }
    }
    return ans;
}
