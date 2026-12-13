/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/
 */

/**
 * @param {number} n
 * @param {number} target
 * @return {number[]}
 */
var lexSmallestNegatedPerm = function(n, target) {
    const total = (n * (n + 1)) / 2;
    if (Math.abs(target) > total || (target - total) % 2 !== 0) return [];

    const res = new Array(n);
    let left = 0, right = n - 1;
    for (let i = n; i >= 1; i--) {
        if (target + i <= ((i - 1) * i) / 2) {
            target += i;
            res[left++] = -i;
        } else {
            target -= i;
            res[right--] = i;
        }
    }
    return res;
};
