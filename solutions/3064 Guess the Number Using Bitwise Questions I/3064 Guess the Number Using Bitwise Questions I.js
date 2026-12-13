/**
 * @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/
 */

function findNumber() {
    let n = 0;
    for(let i = 0; i < 32; ++i){
        if (commonSetBits(1 << i)) {
            n |= 1 << i;
        }
    }
    return n;
}
