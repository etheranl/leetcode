/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-winning-players/description/
 */

/**
 * @param {number} n
 * @param {number[][]} pick
 * @return {number}
 */
function winningPlayerCount(n, pick) {
    const cnt = Array.from({
        length: n
    }, ()=>Array(11).fill(0));
    const s = new Set();
    for (const [x, y] of pick){
        if (++cnt[x][y] > x) {
            s.add(x);
        }
    }
    return s.size;
}
