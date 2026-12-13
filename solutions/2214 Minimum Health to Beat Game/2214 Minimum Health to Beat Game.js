/**
 * @desc see:https://leetcode.com/problems/minimum-health-to-beat-game/description/
 */

function minimumHealth(damage, armor) {
    let s = 0;
    let mx = 0;
    for (const v of damage){
        mx = Math.max(mx, v);
        s += v;
    }
    return s - Math.min(mx, armor) + 1;
}
