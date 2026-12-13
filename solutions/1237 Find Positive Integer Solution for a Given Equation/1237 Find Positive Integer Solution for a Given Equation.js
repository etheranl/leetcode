/**
 * @desc see:https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/description/
 */

/**
 * // This is the CustomFunction's API interface.
 * // You should not implement it, or speculate about its implementation
 * function CustomFunction() {
 *     @param {integer, integer} x, y
 *     @return {integer}
 *     this.f = function(x, y) {
 *         ...
 *     };
 * };
 */
function findSolution(customfunction, z) {
    const ans = [];
    for(let x = 1; x <= 1000; ++x){
        let l = 1;
        let r = 1000;
        while(l < r){
            const mid = l + r >> 1;
            if (customfunction.f(x, mid) >= z) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if (customfunction.f(x, l) == z) {
            ans.push([
                x,
                l
            ]);
        }
    }
    return ans;
}
