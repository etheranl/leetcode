/**
 * @desc see:https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/
 */

/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
function minimumNumbers(num, k) {
    if (!num) return 0;
    let digit = num % 10;
    for(let i = 1; i < 11; i++){
        let target = i * k;
        if (target <= num && target % 10 == digit) return i;
    }
    return -1;
}
