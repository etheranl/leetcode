/**
 * @desc see:https://leetcode.com/problems/minimum-impossible-or/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minImpossibleOR(nums) {
    const s = new Set();
    for (const x of nums){
        s.add(x);
    }
    for(let i = 0;; ++i){
        if (!s.has(1 << i)) {
            return 1 << i;
        }
    }
}
