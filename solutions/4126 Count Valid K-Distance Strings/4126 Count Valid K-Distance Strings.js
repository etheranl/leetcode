/**
 * @desc see:https://leetcode.com/problems/count-valid-k-distance-strings/description/
 */

const MOD = 1_000_000_007n;
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function countValidStrings(n, k) {
    return Number(pow(26n, k) * pow(25n, n - k) % MOD);
}
function pow(x, n) {
    let res = 1n;
    while(n > 0){
        if (n & 1) {
            res = res * x % MOD;
        }
        x = x * x % MOD;
        n >>= 1;
    }
    return res;
}
