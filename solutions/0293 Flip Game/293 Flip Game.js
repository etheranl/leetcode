/**
 * @desc see:https://leetcode.com/problems/flip-game/description/
 */

function generatePossibleNextMoves(currentState) {
    const s = currentState.split('');
    const ans = [];
    for(let i = 0; i < s.length - 1; ++i){
        if (s[i] === '+' && s[i + 1] === '+') {
            s[i] = s[i + 1] = '-';
            ans.push(s.join(''));
            s[i] = s[i + 1] = '+';
        }
    }
    return ans;
}
