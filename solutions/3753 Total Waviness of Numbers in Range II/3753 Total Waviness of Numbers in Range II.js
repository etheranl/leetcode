/**
 * @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var totalWaviness = function(num1, num2) {
    const calc = (x) => {
        if (x < 100) return 0n;
        const s = String(x);
        const n = s.length;
        const memoCnt = new BigInt64Array(n * 121).fill(-1n);
        const memoWav = new BigInt64Array(n * 121);

        const dfs = (pos, prev2, prev1, limit) => {
            if (pos === n) return [prev1 !== 10 ? 1n : 0n, 0n];
            const key = (pos * 11 + prev2) * 11 + prev1;
            if (!limit && memoCnt[key] !== -1n) {
                return [memoCnt[key], memoWav[key]];
            }
            const up = limit ? s.charCodeAt(pos) - 48 : 9;
            let c = 0n;
            let w = 0n;
            for (let d = 0; d <= up; d++) {
                const nlimit = limit && d === up;
                let np2, np1, add = 0;
                if (prev1 === 10) {
                    np2 = 10;
                    np1 = d === 0 ? 10 : d;
                } else {
                    np2 = prev1;
                    np1 = d;
                    if (
                        prev2 !== 10 &&
                        ((prev1 > prev2 && prev1 > d) || (prev1 < prev2 && prev1 < d))
                    ) {
                        add = 1;
                    }
                }
                const [tc, tw] = dfs(pos + 1, np2, np1, nlimit);
                c += tc;
                w += add ? tw + tc : tw;
            }
            if (!limit) {
                memoCnt[key] = c;
                memoWav[key] = w;
            }
            return [c, w];
        };

        return dfs(0, 10, 10, true)[1];
    };

    return Number(calc(num2) - calc(num1 - 1));
};
