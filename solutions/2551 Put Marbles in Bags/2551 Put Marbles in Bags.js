/**
 * @desc see:https://leetcode.com/problems/put-marbles-in-bags/description/
 */

/**
 * @param {number[]} weights
 * @param {number} k
 * @return {number}
 */
function putMarbles(weights, k) {
    const n = weights.length;
    const arr = [];
    for(let i = 0; i < n - 1; ++i){
        arr.push(weights[i] + weights[i + 1]);
    }
    arr.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < k - 1; ++i){
        ans += arr[n - i - 2] - arr[i];
    }
    return ans;
}
