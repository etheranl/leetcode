/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/
 */

/**
 * @param {number[]} d
 * @param {number[]} r
 * @return {number}
 */
var minimumTime = function(d, r) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const l = (r[0] / gcd(r[0], r[1])) * r[1];
    const totalD = d[0] + d[1];
    let left = totalD;
    let right = totalD * 2;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (
            mid - Math.floor(mid / r[0]) >= d[0] &&
            mid - Math.floor(mid / r[1]) >= d[1] &&
            mid - Math.floor(mid / l) >= totalD
        ) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return left;
};
