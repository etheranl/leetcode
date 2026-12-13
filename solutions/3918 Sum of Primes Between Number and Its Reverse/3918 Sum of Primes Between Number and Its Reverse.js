/**
 * @desc see:https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/
 */

const LIMIT = 1000;
const isPrime = new Array(LIMIT + 1).fill(true);
isPrime[0] = isPrime[1] = false;
for(let i = 2; i * i <= LIMIT; i++){
    if (isPrime[i]) {
        for(let j = i * i; j <= LIMIT; j += i){
            isPrime[j] = false;
        }
    }
}
/**
 * @param {number} n
 * @return {number}
 */
function sumOfPrimesInRange(n) {
    const r = parseInt(n.toString().split('').reverse().join(''));
    const low = Math.min(n, r);
    const high = Math.max(n, r);
    let sum = 0;
    for(let x = low; x <= high; x++){
        if (isPrime[x]) sum += x;
    }
    return sum;
}
