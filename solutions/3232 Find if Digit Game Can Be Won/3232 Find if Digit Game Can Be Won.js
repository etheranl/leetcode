/**
 * @desc see:https://leetcode.com/problems/find-if-digit-game-can-be-won/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canAliceWin(nums) {
    let [a, b] = [
        0,
        0
    ];
    for (const x of nums){
        if (x < 10) {
            a += x;
        } else {
            b += x;
        }
    }
    return a !== b;
}
