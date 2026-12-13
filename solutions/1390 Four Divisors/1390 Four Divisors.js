/**
 * @desc see:https://leetcode.com/problems/four-divisors/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumFourDivisors(nums) {
    const f = (x)=>{
        let cnt = 2;
        let s = x + 1;
        for(let i = 2; i * i <= x; ++i){
            if (x % i === 0) {
                ++cnt;
                s += i;
                if (i * i !== x) {
                    ++cnt;
                    s += Math.floor(x / i);
                }
            }
        }
        return cnt === 4 ? s : 0;
    };
    return nums.reduce((acc, x)=>acc + f(x), 0);
}
