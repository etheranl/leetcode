/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/
 */

/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
    const n = hamsters.length;
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        if (hamsters[i] === 'H') {
            if (i + 1 < n && hamsters[i + 1] === '.') {
                ++ans;
                i += 2;
            } else if (i - 1 >= 0 && hamsters[i - 1] === '.') {
                ++ans;
            } else {
                return -1;
            }
        }
    }
    return ans;
};
