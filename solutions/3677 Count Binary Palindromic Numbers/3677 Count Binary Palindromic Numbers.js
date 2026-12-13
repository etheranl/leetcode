/**
 * @desc see:https://leetcode.com/problems/count-binary-palindromic-numbers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countBinaryPalindromes = function(n) {
    const bn = BigInt(n);
    let len = 0n;
    for (let t = bn; t > 0n; t >>= 1n) len++;
    const l = len >> 1n;
    let rev = 0n;
    const top = bn >> (len - l);
    for (let i = 0n; i < l; i++) {
        if ((top >> i) & 1n) rev |= 1n << (l - 1n - i);
    }
    const p = ((bn >> l) << l) | rev;
    return Number(((1n << l) - 1n) + (bn >> l) + (p <= bn ? 1n : 0n));
};
