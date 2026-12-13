/**
 * @desc see:https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
function minQueenMoves(source, target) {
    const [sr, sc] = source;
    const [tr, tc] = target;
    if (sr === tr && sc === tc) {
        return 0;
    }
    if (sr === tr || sc === tc || Math.abs(sr - tr) === Math.abs(sc - tc)) {
        return 1;
    }
    return 2;
}
