/**
 * @desc see:https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function minimumSum(n, k) {
    let s = 0;
    let i = 1;
    const vis = Array(n + k + 1).fill(false);
    while(n--){
        while(vis[i]){
            ++i;
        }
        if (k >= i) {
            vis[k - i] = true;
        }
        s += i++;
    }
    return s;
}
