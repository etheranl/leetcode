/**
 * @desc see:https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/description/
 */

/**
 * @param {number[]} player1
 * @param {number[]} player2
 * @return {number}
 */
function isWinner(player1, player2) {
    const f = (arr)=>{
        let s = 0;
        for(let i = 0; i < arr.length; ++i){
            s += arr[i];
            if (i && arr[i - 1] === 10 || i > 1 && arr[i - 2] === 10) {
                s += arr[i];
            }
        }
        return s;
    };
    const a = f(player1);
    const b = f(player2);
    return a > b ? 1 : a < b ? 2 : 0;
}
