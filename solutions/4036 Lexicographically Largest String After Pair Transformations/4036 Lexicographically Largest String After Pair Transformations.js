/**
 * @desc see:https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/
 */

/**
 * @param {number[]} nums
 * @return {string[]}
 */
function largestString(nums) {
    const ans = [];
    for (let x of nums){
        const s = [];
        for(let j = 25; j >= 0; --j){
            const t = x >> j;
            s.push(String.fromCharCode(97 + j).repeat(t));
            x &= (1 << j) - 1;
        }
        ans.push(s.join(''));
    }
    return ans;
}
