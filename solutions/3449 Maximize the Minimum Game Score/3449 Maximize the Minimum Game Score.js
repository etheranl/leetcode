/**
 * @desc see:https://leetcode.com/problems/maximize-the-minimum-game-score/description/
 */

/**
 * @param {number[]} points
 * @param {number} m
 * @return {number}
 */
var maxScore = function(points, m) {
    const n = points.length;
    if (m < n) return 0;

    let minP = points[0];
    for (let i = 1; i < n; i++) {
        if (points[i] < minP) minP = points[i];
    }

    const check = (x) => {
        let cnt = 0;
        let prev = 0;
        for (let i = 0; i < n; i++) {
            const p = points[i];
            const need = Math.floor((x + p - 1) / p);
            const remain = need - prev;
            if (remain >= 1) {
                prev = remain - 1;
                cnt += 2 * remain - 1;
            } else if (i !== n - 1) {
                prev = 0;
                cnt += 1;
            }
            if (cnt > m) return false;
        }
        return true;
    };

    let left = 1;
    let right = minP * Math.floor((m + 1) / 2);
    while (left <= right) {
        const mid = left + Math.floor((right - left) / 2);
        if (check(mid)) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return right;
};
