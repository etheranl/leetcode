/**
 * @desc see:https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/description/
 */

/**
 * @param {number[]} tasks
 * @return {number}
 */
function minimumRounds(tasks) {
    const cnt = new Map();
    for (const t of tasks){
        cnt.set(t, (cnt.get(t) || 0) + 1);
    }
    let ans = 0;
    for (const v of cnt.values()){
        if (v == 1) {
            return -1;
        }
        ans += Math.floor(v / 3) + (v % 3 === 0 ? 0 : 1);
    }
    return ans;
}
