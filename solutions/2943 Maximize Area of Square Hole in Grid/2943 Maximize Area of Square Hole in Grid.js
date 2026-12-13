/**
 * @desc see:https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} hBars
 * @param {number[]} vBars
 * @return {number}
 */
function maximizeSquareHoleArea(n, m, hBars, vBars) {
    const f = (nums)=>{
        nums.sort((a, b)=>a - b);
        let [ans, cnt] = [
            1,
            1
        ];
        for(let i = 1; i < nums.length; ++i){
            if (nums[i] === nums[i - 1] + 1) {
                ans = Math.max(ans, ++cnt);
            } else {
                cnt = 1;
            }
        }
        return ans + 1;
    };
    return Math.min(f(hBars), f(vBars)) ** 2;
}
