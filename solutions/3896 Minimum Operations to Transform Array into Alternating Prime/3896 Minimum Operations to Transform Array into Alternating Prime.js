/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/
 */

const MX = 200000;
const isPrime = (()=>{
    const p = Array(MX + 1).fill(true);
    p[0] = p[1] = false;
    for(let i = 2; i <= Math.floor(MX / i); ++i){
        if (p[i]) {
            for(let j = i * i; j <= MX; j += i){
                p[j] = false;
            }
        }
    }
    return p;
})();
const primes = Array.from({
    length: MX - 1
}, (_1, i)=>i + 2).filter((i)=>isPrime[i]);
/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        const x = nums[i];
        if ((i & 1) === 0) {
            const j = _sortedIndex(primes, x);
            ans += primes[j] - x;
        } else if (isPrime[x]) {
            ans += x === 2 ? 2 : 1;
        }
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
