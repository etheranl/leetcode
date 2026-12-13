/**
 * @desc see:https://leetcode.com/problems/check-if-any-element-has-prime-frequency/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function checkPrimeFrequency(nums) {
    const cnt = {};
    for (const x of nums){
        cnt[x] = (cnt[x] || 0) + 1;
    }
    for (const x of Object.values(cnt)){
        if (isPrime(x)) {
            return true;
        }
    }
    return false;
}
function isPrime(x) {
    if (x < 2) {
        return false;
    }
    for(let i = 2; i * i <= x; i++){
        if (x % i === 0) {
            return false;
        }
    }
    return true;
}
