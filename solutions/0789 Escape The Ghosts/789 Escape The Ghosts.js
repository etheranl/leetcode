/**
 * @desc see:https://leetcode.com/problems/escape-the-ghosts/description/
 */

/**
 * @param {number[][]} ghosts
 * @param {number[]} target
 * @return {boolean}
 */
function escapeGhosts(ghosts, target) {
    const [tx, ty] = target;
    for (const [x, y] of ghosts){
        if (Math.abs(tx - x) + Math.abs(ty - y) <= Math.abs(tx) + Math.abs(ty)) {
            return false;
        }
    }
    return true;
}
