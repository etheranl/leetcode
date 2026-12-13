/**
 * @desc see:https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/
 */

/**
 * @param {number[]} demand
 * @param {number[]} fuel
 * @return {number}
 */
var minMaxWaitingTime = function(demand, fuel) {
    const n = demand.length;
    const f0 = fuel[0];
    const f1 = fuel[1];
    const FULL = (1n << BigInt(f0 + 1)) - 1n;

    const highMask = (x) => {
        if (x <= 0) return FULL;
        if (x > f0) return 0n;
        return FULL ^ ((1n << BigInt(x)) - 1n);
    };

    const findMaxServed = () => {
        let mask = 1n;
        let total = 0;
        for (let i = 0; i < n; i++) {
            const d = demand[i];
            mask = ((mask << BigInt(d)) & FULL) | (mask & highMask(total + d - f1));
            if (mask === 0n) return i;
            total += d;
        }
        return n;
    };

    const l = findMaxServed();
    if (l === 0) return -1;

    let mx = 0;
    for (let i = 0; i < n; i++) {
        if (demand[i] > mx) mx = demand[i];
    }

    const check = (w) => {
        let dp = [new BigUint64Array(mx + 1), new BigUint64Array(mx + 1)];
        let ndp = [new BigUint64Array(mx + 1), new BigUint64Array(mx + 1)];
        dp[0][0] = 1n;
        let total = 0;
        for (let i = 0; i < l; i++) {
            ndp[0].fill(0n);
            ndp[1].fill(0n);
            const curD = demand[i];
            const prevD = i > 0 ? demand[i - 1] : 0;
            const shiftD = BigInt(curD);
            const hMask = highMask(total + curD - f1);
            for (let last = 0; last < 2; last++) {
                const row = dp[last];
                for (let gap = 0; gap <= mx; gap++) {
                    const mask = row[gap];
                    if (mask === 0n) continue;
                    if (prevD <= w) {
                        const ng = gap > prevD ? gap - prevD : 0;
                        if (last === 0) {
                            ndp[0][ng] |= (mask << shiftD) & FULL;
                        } else {
                            ndp[1][ng] |= mask & hMask;
                        }
                    }
                    if (gap <= w) {
                        const nl = last ^ 1;
                        const ng = prevD > gap ? prevD - gap : 0;
                        if (nl === 0) {
                            ndp[0][ng] |= (mask << shiftD) & FULL;
                        } else {
                            ndp[1][ng] |= mask & hMask;
                        }
                    }
                }
            }
            const tmp = dp;
            dp = ndp;
            ndp = tmp;
            total += curD;
        }
        for (let last = 0; last < 2; last++) {
            for (let gap = 0; gap <= mx; gap++) {
                if (dp[last][gap] !== 0n) return true;
            }
        }
        return false;
    };

    let left = 0;
    let right = mx;
    while (left <= right) {
        const mid = (left + right) >> 1;
        if (check(mid)) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return left;
};
