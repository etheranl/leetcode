/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/description/
 */

/**
 * @param {number[]} milestones
 * @return {number}
 */
function numberOfWeeks(milestones) {
    const mx = Math.max(...milestones);
    const s = milestones.reduce((a, b)=>a + b, 0);
    const rest = s - mx;
    return mx > rest + 1 ? rest * 2 + 1 : s;
}
