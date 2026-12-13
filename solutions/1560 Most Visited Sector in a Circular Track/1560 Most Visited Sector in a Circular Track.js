/**
 * @desc see:https://leetcode.com/problems/most-visited-sector-in-a-circular-track/description/
 */

/**
 * @param {number} n
 * @param {number[]} rounds
 * @return {number[]}
 */
function mostVisited(n, rounds) {
    const ans = [];
    const m = rounds.length - 1;
    if (rounds[0] <= rounds[m]) {
        for(let i = rounds[0]; i <= rounds[m]; ++i){
            ans.push(i);
        }
    } else {
        for(let i = 1; i <= rounds[m]; ++i){
            ans.push(i);
        }
        for(let i = rounds[0]; i <= n; ++i){
            ans.push(i);
        }
    }
    return ans;
}
