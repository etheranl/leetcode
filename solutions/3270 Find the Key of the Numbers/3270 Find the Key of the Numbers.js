/**
 * @desc see:https://leetcode.com/problems/find-the-key-of-the-numbers/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @param {number} num3
 * @return {number}
 */
function generateKey(num1, num2, num3) {
    let [ans, k] = [
        0,
        1
    ];
    for(let i = 0; i < 4; ++i){
        const x = Math.min((num1 / k | 0) % 10, (num2 / k | 0) % 10, (num3 / k | 0) % 10);
        ans += x * k;
        k *= 10;
    }
    return ans;
}
