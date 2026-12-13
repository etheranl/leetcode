/**
 * @desc see:https://leetcode.com/problems/sequential-digits/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @return {number[]}
 */
function sequentialDigits(low, high) {
    const ans = [];
    for(let i = 1; i < 9; ++i){
        let x = i;
        for(let j = i + 1; j < 10; ++j){
            x = x * 10 + j;
            if (x >= low && x <= high) {
                ans.push(x);
            }
        }
    }
    ans.sort((a, b)=>a - b);
    return ans;
}
