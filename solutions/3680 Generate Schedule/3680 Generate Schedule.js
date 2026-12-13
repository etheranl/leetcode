/**
 * @desc see:https://leetcode.com/problems/generate-schedule/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
var generateSchedule = function(n) {
    if (n <= 4) return [];
    const used = Array.from({ length: n }, () => new Uint8Array(n));
    const cnt = new Int32Array(n);
    const total = n * (n - 1);
    const res = new Array(total);
    let prevA = -1, prevB = -1;
    for (let d = 0; d < total; d++) {
        let bestScore = Infinity;
        let ba = -1, bb = -1;
        for (let a = 0; a < n; a++) {
            if (a === prevA || a === prevB) continue;
            const ua = used[a];
            const ca = cnt[a];
            for (let b = 0; b < n; b++) {
                if (b === a || b === prevA || b === prevB || ua[b]) continue;
                const sc = ca + cnt[b];
                if (sc < bestScore) {
                    bestScore = sc;
                    ba = a;
                    bb = b;
                }
            }
        }
        used[ba][bb] = 1;
        cnt[ba]++;
        cnt[bb]++;
        res[d] = [ba, bb];
        prevA = ba;
        prevB = bb;
    }
    return res;
};
