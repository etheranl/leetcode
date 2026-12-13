/**
 * @desc see:https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function monkeyMove(n) {
    const mod = 10 ** 9 + 7;
    const qpow = (a, n)=>{
        let ans = 1n;
        for(; n; n >>>= 1){
            if (n & 1) {
                ans = ans * BigInt(a) % BigInt(mod);
            }
            a = Number(BigInt(a) * BigInt(a) % BigInt(mod));
        }
        return Number(ans);
    };
    return (qpow(2, n) - 2 + mod) % mod;
}
