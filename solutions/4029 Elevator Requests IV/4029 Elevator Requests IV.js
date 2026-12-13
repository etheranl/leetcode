/**
 * @desc see:https://leetcode.com/problems/elevator-requests-iv/description/
 */

var elevatorRequests = function(n, start, requests) {
    const lookup = new Map();
    for (let i = 0; i < requests.length; i++) {
        const a = requests[i][0];
        const f = requests[i][1];
        const prev = lookup.get(f);
        if (prev === undefined || a > prev) {
            lookup.set(f, a);
        }
    }
    const pairs = Array.from(lookup.entries()).sort((a, b) => a[0] - b[0]);
    const m = pairs.length;
    if (m === 1) {
        return Math.max(Math.abs(start - pairs[0][0]), pairs[0][1]);
    }

    let dp0 = new Float64Array(m);
    let dp1 = new Float64Array(m);
    let ndp0 = new Float64Array(m);
    let ndp1 = new Float64Array(m);
    dp0.fill(Infinity);
    dp1.fill(Infinity);
    dp0[1] = Math.max(Math.abs(start - pairs[0][0]), pairs[0][1]);
    dp1[0] = Math.max(Math.abs(start - pairs[m - 1][0]), pairs[m - 1][1]);

    let result = Infinity;
    for (let l = m - 1; l >= 1; l--) {
        ndp0.fill(Infinity);
        ndp1.fill(Infinity);
        const limit = m - l;
        for (let i = 0; i <= limit; i++) {
            const j = i + l - 1;
            for (let s = 0; s < 2; s++) {
                const cur = s === 0 ? dp0[i] : dp1[i];
                if (cur === Infinity) continue;
                const x = s === 0 ? pairs[i - 1][0] : pairs[j + 1][0];
                if (l === 1) {
                    const cand = Math.max(cur + Math.abs(x - pairs[i][0]), pairs[i][1]);
                    if (cand < result) result = cand;
                    continue;
                }
                const cLeft = Math.max(cur + Math.abs(x - pairs[i][0]), pairs[i][1]);
                if (cLeft < ndp0[i + 1]) ndp0[i + 1] = cLeft;
                const cRight = Math.max(cur + Math.abs(x - pairs[j][0]), pairs[j][1]);
                if (cRight < ndp1[i]) ndp1[i] = cRight;
            }
        }
        let tmp = dp0; dp0 = ndp0; ndp0 = tmp;
        tmp = dp1; dp1 = ndp1; ndp1 = tmp;
    }
    return result;
};
