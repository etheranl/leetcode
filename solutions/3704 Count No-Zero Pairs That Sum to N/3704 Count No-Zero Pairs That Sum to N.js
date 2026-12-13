/**
 * @desc see:https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countNoZeroPairs = function(n) {
    const s = String(n);
    const m = s.length;
    const digits = new Int32Array(m + 1);
    for (let i = 0; i < m; i++) {
        digits[i] = s.charCodeAt(m - 1 - i) - 48;
    }

    let dp = new Float64Array(8);
    dp[(0 << 2) | (1 << 1) | 1] = 1;

    for (let pos = 0; pos <= m; pos++) {
        const ndp = new Float64Array(8);
        const target = digits[pos];
        for (let carry = 0; carry <= 1; carry++) {
            for (let aliveA = 0; aliveA <= 1; aliveA++) {
                for (let aliveB = 0; aliveB <= 1; aliveB++) {
                    const ways = dp[(carry << 2) | (aliveA << 1) | aliveB];
                    if (ways === 0) continue;

                    const aStart = (aliveA && pos === 0) ? 1 : 0;
                    const aEnd = aliveA ? 9 : 0;
                    const bStart = (aliveB && pos === 0) ? 1 : 0;
                    const bEnd = aliveB ? 9 : 0;

                    for (let da = aStart; da <= aEnd; da++) {
                        const na = da > 0 ? 1 : 0;
                        for (let db = bStart; db <= bEnd; db++) {
                            const sum = da + db + carry;
                            if (sum % 10 !== target) continue;
                            const nb = db > 0 ? 1 : 0;
                            const ncarry = sum >= 10 ? 1 : 0;
                            ndp[(ncarry << 2) | (na << 1) | nb] += ways;
                        }
                    }
                }
            }
        }
        dp = ndp;
    }

    return dp[0];
};
