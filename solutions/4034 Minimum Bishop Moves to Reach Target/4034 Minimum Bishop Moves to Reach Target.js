/**
 * @desc see:https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
function minBishopMoves(source, target) {
    const [sr, sc] = source;
    const [tr, tc] = target;
    if ((sr + sc) % 2 !== (tr + tc) % 2) {
        return -1;
    }
    if (Math.abs(sr - tr) === Math.abs(sc - tc)) {
        return 1;
    }
    return 2;
}
