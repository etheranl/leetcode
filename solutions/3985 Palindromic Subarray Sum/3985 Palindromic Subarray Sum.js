/**
 * @desc see:https://leetcode.com/problems/palindromic-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var getSum = function(nums) {
    const n = nums.length;
    const prefix = new Float64Array(n + 1);
    const T = new Int32Array(2 * n + 3);
    T[0] = -1;
    T[1] = -2;
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
        T[2 * i + 2] = nums[i];
        T[2 * i + 3] = -2;
    }
    T[2 * n + 2] = -3;

    const m = T.length;
    const P = new Int32Array(m);
    let C = 0;
    let R = 0;
    let ans = 0;
    for (let i = 1; i < m - 1; i++) {
        if (R > i) {
            const mirror = 2 * C - i;
            P[i] = R - i < P[mirror] ? R - i : P[mirror];
        }
        while (T[i + 1 + P[i]] === T[i - 1 - P[i]]) {
            P[i]++;
        }
        if (i + P[i] > R) {
            C = i;
            R = i + P[i];
        }
        const s = prefix[(i + P[i]) >> 1] - prefix[(i - P[i]) >> 1];
        if (s > ans) ans = s;
    }
    return ans;
};
