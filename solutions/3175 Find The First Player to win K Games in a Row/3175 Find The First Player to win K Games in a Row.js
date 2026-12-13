/**
 * @desc see:https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/description/
 */

/**
 * @param {number[]} skills
 * @param {number} k
 * @return {number}
 */
function findWinningPlayer(skills, k) {
    const n = skills.length;
    k = Math.min(k, n - 1);
    let [i, cnt] = [
        0,
        0
    ];
    for(let j = 1; j < n; ++j){
        if (skills[i] < skills[j]) {
            i = j;
            cnt = 1;
        } else {
            ++cnt;
        }
        if (cnt === k) {
            break;
        }
    }
    return i;
}
