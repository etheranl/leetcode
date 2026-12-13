/**
 * @desc see:https://leetcode.com/problems/task-scheduler-ii/description/
 */

/**
 * @param {number[]} tasks
 * @param {number} space
 * @return {number}
 */
function taskSchedulerII(tasks, space) {
    const day = new Map();
    let ans = 0;
    for (const task of tasks){
        ++ans;
        ans = Math.max(ans, day.get(task) ?? 0);
        day.set(task, ans + space + 1);
    }
    return ans;
}
