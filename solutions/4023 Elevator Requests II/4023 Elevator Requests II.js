/**
 * @desc see:https://leetcode.com/problems/elevator-requests-ii/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @param {number[]} requests
 * @return {number}
 */
var elevatorRequests = function(n, start, requests) {
    const arr = requests.slice();
    if (arr.indexOf(start) === -1) {
        arr.push(start);
    }
    arr.sort((a, b) => a - b);
    const m = arr.length;
    const k = arr.indexOf(start);

    let dp0 = new Float64Array(m);
    let dp1 = new Float64Array(m);
    let ndp0 = new Float64Array(m);
    let ndp1 = new Float64Array(m);
    dp0.fill(Infinity);
    dp1.fill(Infinity);
    dp0[k] = 0;
    dp1[k] = 0;

    for (let l = 1; l < m; l++) {
        ndp0.fill(Infinity);
        ndp1.fill(Infinity);
        const rem = m - l;
        const lo = k - l + 1 > 0 ? k - l + 1 : 0;
        const hi = m - l < k ? m - l : k;
        for (let i = lo; i <= hi; i++) {
            const j = i + l - 1;
            const c0 = dp0[i];
            const c1 = dp1[i];
            if (i - 1 >= 0) {
                const v0 = c0 + (arr[i] - arr[i - 1]) * rem;
                const v1 = c1 + (arr[j] - arr[i - 1]) * rem;
                const best = v0 < v1 ? v0 : v1;
                if (best < ndp0[i - 1]) ndp0[i - 1] = best;
            }
            if (j + 1 < m) {
                const v0 = c0 + (arr[j + 1] - arr[i]) * rem;
                const v1 = c1 + (arr[j + 1] - arr[j]) * rem;
                const best = v0 < v1 ? v0 : v1;
                if (best < ndp1[i]) ndp1[i] = best;
            }
        }
        let tmp = dp0; dp0 = ndp0; ndp0 = tmp;
        tmp = dp1; dp1 = ndp1; ndp1 = tmp;
    }
    return dp0[0] < dp1[0] ? dp0[0] : dp1[0];
};
