/**
 * @desc see:https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/
 */

const MX = 500000;
const isPrime = Array(MX + 1).fill(true);
isPrime[0] = false;
isPrime[1] = false;
const primes = [];
const s = [];
(function init() {
    for(let i = 2; i <= MX; i++){
        if (isPrime[i]) {
            primes.push(i);
            if (i * i <= MX) {
                for(let j = i * i; j <= MX; j += i){
                    isPrime[j] = false;
                }
            }
        }
    }
    s.push(0);
    let t = 0;
    for (const x of primes){
        t += x;
        if (t > MX) break;
        if (isPrime[t]) {
            s.push(t);
        }
    }
})();
/**
 * @param {number} n
 * @return {number}
 */
function largestPrime(n) {
    const i = _sortedIndex(s, n + 1) - 1;
    return s[i];
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
