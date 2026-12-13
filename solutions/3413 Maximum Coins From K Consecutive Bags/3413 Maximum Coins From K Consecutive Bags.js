/**
 * @desc see:https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/description/
 */

/**
 * @param {number[][]} coins
 * @param {number} k
 * @return {number}
 */
var maximumCoins = function(coins, k) {
    const arr = coins.map(([l, r, c]) => [l, r, c]);
    arr.sort((a, b) => a[0] - b[0]);

    const maxAmount = () => {
        let result = 0;
        let curr = 0;
        let left = 0;
        for (let right = 0; right < arr.length; right++) {
            curr += (arr[right][1] - arr[right][0] + 1) * arr[right][2];
            while (arr[right][1] - arr[left][1] + 1 > k) {
                curr -= (arr[left][1] - arr[left][0] + 1) * arr[left][2];
                left++;
            }
            const excess = arr[right][1] - arr[left][0] + 1 - k;
            const cand = curr - (excess > 0 ? excess * arr[left][2] : 0);
            if (cand > result) result = cand;
        }
        return result;
    };

    let result = maxAmount();
    arr.reverse();
    for (let i = 0; i < arr.length; i++) {
        const l = arr[i][0];
        const r = arr[i][1];
        arr[i][0] = -r;
        arr[i][1] = -l;
    }
    const rev = maxAmount();
    return rev > result ? rev : result;
};
