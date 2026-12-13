/**
 * @desc see:https://leetcode.com/problems/number-of-good-binary-strings/description/
 */

function goodBinaryStrings(minLength, maxLength, oneGroup, zeroGroup) {
    const mod = 10 ** 9 + 7;
    const f = Array(maxLength + 1).fill(0);
    f[0] = 1;
    for(let i = 1; i <= maxLength; ++i){
        if (i >= oneGroup) {
            f[i] += f[i - oneGroup];
        }
        if (i >= zeroGroup) {
            f[i] += f[i - zeroGroup];
        }
        f[i] %= mod;
    }
    return f.slice(minLength).reduce((a, b)=>a + b, 0) % mod;
}
