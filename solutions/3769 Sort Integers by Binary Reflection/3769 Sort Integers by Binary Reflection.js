/**
 * @desc see:https://leetcode.com/problems/sort-integers-by-binary-reflection/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function sortByReflection(nums) {
    const f = (x)=>{
        let y = 0;
        for(; x; x >>= 1){
            y = y << 1 | x & 1;
        }
        return y;
    };
    nums.sort((a, b)=>{
        const fa = f(a);
        const fb = f(b);
        if (fa !== fb) {
            return fa - fb;
        }
        return a - b;
    });
    return nums;
}
