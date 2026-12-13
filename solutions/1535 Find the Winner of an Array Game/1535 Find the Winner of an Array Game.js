/**
 * @desc see:https://leetcode.com/problems/find-the-winner-of-an-array-game/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
function getWinner(arr, k) {
    let mx = arr[0];
    let cnt = 0;
    for (const x of arr.slice(1)){
        if (mx < x) {
            mx = x;
            cnt = 1;
        } else {
            ++cnt;
        }
        if (cnt === k) {
            break;
        }
    }
    return mx;
}
