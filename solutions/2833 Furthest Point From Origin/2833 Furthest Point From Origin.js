/**
 * @desc see:https://leetcode.com/problems/furthest-point-from-origin/description/
 */

/**
 * @param {string} moves
 * @return {number}
 */
function furthestDistanceFromOrigin(moves) {
    const count = (c)=>moves.split('').filter((x)=>x === c).length;
    return Math.abs(count('L') - count('R')) + count('_');
}
