/**
 * @desc see:https://leetcode.com/problems/minimum-hours-of-training-to-win-a-competition/description/
 */

/**
 * @param {number} initialEnergy
 * @param {number} initialExperience
 * @param {number[]} energy
 * @param {number[]} experience
 * @return {number}
 */
function minNumberOfHours(x, y, energy, experience) {
    let ans = 0;
    for(let i = 0; i < energy.length; ++i){
        const [dx, dy] = [
            energy[i],
            experience[i]
        ];
        if (x <= dx) {
            ans += dx + 1 - x;
            x = dx + 1;
        }
        if (y <= dy) {
            ans += dy + 1 - y;
            y = dy + 1;
        }
        x -= dx;
        y += dy;
    }
    return ans;
}
