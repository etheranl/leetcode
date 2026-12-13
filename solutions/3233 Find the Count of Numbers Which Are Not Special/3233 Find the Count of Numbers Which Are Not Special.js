/**
 * @desc see:https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/description/
 */

const m = 31623;
const primes = Array(m + 1).fill(true);
(()=>{
    primes[0] = primes[1] = false;
    for(let i = 2; i <= m; ++i){
        if (primes[i]) {
            for(let j = i * 2; j <= m; j += i){
                primes[j] = false;
            }
        }
    }
})();
/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
function nonSpecialCount(l, r) {
    const lo = Math.ceil(Math.sqrt(l));
    const hi = Math.floor(Math.sqrt(r));
    let cnt = 0;
    for(let i = lo; i <= hi; ++i){
        if (primes[i]) {
            ++cnt;
        }
    }
    return r - l + 1 - cnt;
}
