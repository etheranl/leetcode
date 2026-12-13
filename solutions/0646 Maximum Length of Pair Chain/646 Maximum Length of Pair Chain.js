/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-pair-chain/description/
 */

/**
 * @param {number[][]} pairs
 * @return {number}
 */
function findLongestChain(pairs) {
    pairs.sort((a, b)=>a[1] - b[1]);
    let [ans, pre] = [
        0,
        -Infinity
    ];
    for (const [a, b] of pairs){
        if (pre < a) {
            ++ans;
            pre = b;
        }
    }
    return ans;
}
