/**
 * @desc see:https://leetcode.com/problems/divisible-game/description/
 */

const PRIMES_3984 = (() => {
    const limit = 1000;
    const isComp = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!isComp[i]) {
            primes.push(i);
            for (let j = i * i; j <= limit; j += i) {
                isComp[j] = 1;
            }
        }
    }
    return primes;
})();

/**
 * @param {number[]} nums
 * @return {number}
 */
var divisibleGame = function(nums) {
    const n = nums.length;
    const prefix = new Float64Array(n + 1);
    const lookup = new Map();
    let minVal = nums[0];
    for (let i = 0; i < n; i++) {
        const val = nums[i];
        prefix[i + 1] = prefix[i] + val;
        if (val < minVal) minVal = val;
        let x = val;
        for (let t = 0; t < PRIMES_3984.length; t++) {
            const p = PRIMES_3984[t];
            if (p * p > x) break;
            if (x % p === 0) {
                let arr = lookup.get(p);
                if (!arr) {
                    arr = [];
                    lookup.set(p, arr);
                }
                arr.push(i);
                while (x % p === 0) x /= p;
            }
        }
        if (x > 1) {
            let arr = lookup.get(x);
            if (!arr) {
                arr = [];
                lookup.set(x, arr);
            }
            arr.push(i);
        }
    }
    let bestDiff = -minVal;
    let bestK = 2;
    for (const [p, idxs] of lookup) {
        let total = 0;
        let j = -1;
        for (let t = 0; t < idxs.length; t++) {
            const i = idxs[t];
            total = Math.max(total - (prefix[i] - prefix[j + 1]), 0) + nums[i];
            if (total > bestDiff) {
                bestDiff = total;
                bestK = p;
            } else if (total === bestDiff && p < bestK) {
                bestK = p;
            }
            j = i;
        }
    }
    const MOD = 1000000007n;
    return Number((((BigInt(bestDiff) * BigInt(bestK)) % MOD) + MOD) % MOD);
};
