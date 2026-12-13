/**
 * @desc see:https://leetcode.com/problems/calculate-score-after-performing-instructions/description/
 */

/**
 * @param {string[]} instructions
 * @param {number[]} values
 * @return {number}
 */
function calculateScore(instructions, values) {
    const n = values.length;
    const vis = Array(n).fill(false);
    let ans = 0;
    let i = 0;
    while(i >= 0 && i < n && !vis[i]){
        vis[i] = true;
        if (instructions[i][0] === 'a') {
            ans += values[i];
            i += 1;
        } else {
            i += values[i];
        }
    }
    return ans;
}
