/**
 * @desc see:https://leetcode.com/problems/replace-non-coprime-numbers-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function replaceNonCoprimes(nums) {
    const gcd = (a, b)=>{
        if (b === 0) {
            return a;
        }
        return gcd(b, a % b);
    };
    const stk = [];
    for (let x of nums){
        stk.push(x);
        while(stk.length > 1){
            x = stk.at(-1);
            const y = stk.at(-2);
            const g = gcd(x, y);
            if (g === 1) {
                break;
            }
            stk.pop();
            stk.pop();
            stk.push(x * y / g | 0);
        }
    }
    return stk;
}
