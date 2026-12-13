/**
 * @desc see:https://leetcode.com/problems/time-needed-to-inform-all-employees/description/
 */

/**
 * @param {number} n
 * @param {number} headID
 * @param {number[]} manager
 * @param {number[]} informTime
 * @return {number}
 */
function numOfMinutes(n, headID, manager, informTime) {
    const g = new Array(n).fill(0).map(()=>[]);
    for(let i = 0; i < n; ++i){
        if (manager[i] !== -1) {
            g[manager[i]].push(i);
        }
    }
    const dfs = (i)=>{
        let ans = 0;
        for (const j of g[i]){
            ans = Math.max(ans, dfs(j) + informTime[i]);
        }
        return ans;
    };
    return dfs(headID);
}
