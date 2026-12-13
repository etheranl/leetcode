/**
 * @desc see:https://leetcode.com/problems/maximum-matching-of-players-with-trainers/description/
 */

/**
 * @param {number[]} players
 * @param {number[]} trainers
 * @return {number}
 */
function matchPlayersAndTrainers(players, trainers) {
    players.sort((a, b)=>a - b);
    trainers.sort((a, b)=>a - b);
    const [m, n] = [
        players.length,
        trainers.length
    ];
    for(let i = 0, j = 0; i < m; ++i, ++j){
        while(j < n && trainers[j] < players[i]){
            ++j;
        }
        if (j === n) {
            return i;
        }
    }
    return m;
}
