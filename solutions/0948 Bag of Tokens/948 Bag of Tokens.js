/**
 * @desc see:https://leetcode.com/problems/bag-of-tokens/description/
 */

/**
 * @param {number[]} tokens
 * @param {number} power
 * @return {number}
 */
function bagOfTokensScore(tokens, power) {
    tokens.sort((a, b)=>a - b);
    let [i, j] = [
        0,
        tokens.length - 1
    ];
    let [ans, score] = [
        0,
        0
    ];
    while(i <= j){
        if (power >= tokens[i]) {
            power -= tokens[i++];
            ans = Math.max(ans, ++score);
        } else if (score) {
            power += tokens[j--];
            score--;
        } else {
            break;
        }
    }
    return ans;
}
