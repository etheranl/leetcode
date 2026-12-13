/**
 * @desc see:https://leetcode.com/problems/count-integers-with-even-digit-sum/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function countEven(num) {
    let ans = 0;
    for(let i = 1; i <= num; ++i){
        let s = 0;
        for(let x = i; x; x = Math.floor(x / 10)){
            s += x % 10;
        }
        if (s % 2 == 0) {
            ++ans;
        }
    }
    return ans;
}
