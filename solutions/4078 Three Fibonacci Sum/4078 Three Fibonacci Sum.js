/**
 * @desc see:https://leetcode.com/problems/three-fibonacci-sum/description/
 */

const f = new Set();
for(let a = 0, b = 1; b < 1000000001;){
    [a, b] = [
        b,
        a + b
    ];
    f.add(b);
}
/**
 * @param {number} n
 * @return {boolean}
 */
function threeFibonacciSum(n) {
    return n % 2 === 0 && f.has(n / 2);
}
