/**
 * @desc see:https://leetcode.com/problems/minimize-xor/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
function minimizeXor(num1, num2) {
    let cnt = 0;
    while(num2){
        num2 &= num2 - 1;
        ++cnt;
    }
    let x = 0;
    for(let i = 30; i >= 0 && cnt > 0; --i){
        if (num1 >> i & 1) {
            x |= 1 << i;
            --cnt;
        }
    }
    for(let i = 0; cnt > 0; ++i){
        if (!(num1 >> i & 1)) {
            x |= 1 << i;
            --cnt;
        }
    }
    return x;
}
