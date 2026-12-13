/**
 * @desc see:https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @return {string}
 */
function winningPlayer(x, y) {
    const k = Math.min(x / 2 | 0, y / 8 | 0);
    x -= k * 2;
    y -= k * 8;
    return x && y >= 4 ? 'Alice' : 'Bob';
}
