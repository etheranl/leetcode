/**
 * @desc see:https://leetcode.com/problems/compute-decimal-representation/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function decimalRepresentation(n) {
    const ans = [];
    let p = 1;
    while(n){
        const v = n % 10;
        n = n / 10 | 0;
        if (v) {
            ans.push(p * v);
        }
        p *= 10;
    }
    ans.reverse();
    return ans;
}
