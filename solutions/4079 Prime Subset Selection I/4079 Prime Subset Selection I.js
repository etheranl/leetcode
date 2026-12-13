/**
 * @desc see:https://leetcode.com/problems/prime-subset-selection-i/description/
 */

const mx = 10 ** 6;
const primes = (()=>{
    const isPrime = new Uint8Array(mx + 1).fill(1);
    isPrime[0] = isPrime[1] = 0;
    const primes = [];
    for(let i = 2; i <= mx; i++){
        if (isPrime[i]) {
            primes.push(i);
            if (i <= mx / i) {
                for(let j = i * i; j <= mx; j += i){
                    isPrime[j] = 0;
                }
            }
        }
    }
    return primes;
})();
/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
function maxPrimes(n, s) {
    const ans = [];
    for (const p of primes){
        if (p > n || p > s) {
            break;
        }
        ans.push(p);
        s -= p;
    }
    return ans;
}
