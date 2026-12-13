/**
 * @desc see:https://leetcode.com/problems/prime-pairs-with-target-sum/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
function findPrimePairs(n) {
    const primes = new Array(n).fill(true);
    for(let i = 2; i < n; ++i){
        if (primes[i]) {
            for(let j = i + i; j < n; j += i){
                primes[j] = false;
            }
        }
    }
    const ans = [];
    for(let x = 2; x <= n / 2; ++x){
        const y = n - x;
        if (primes[x] && primes[y]) {
            ans.push([
                x,
                y
            ]);
        }
    }
    return ans;
}
