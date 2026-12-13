/**
 * @desc see:https://leetcode.com/problems/factorial-generator/description/
 */

function* factorial(n) {
    if (n === 0) {
        yield 1;
    }
    let ans = 1;
    for(let i = 1; i <= n; ++i){
        ans *= i;
        yield ans;
    }
}
