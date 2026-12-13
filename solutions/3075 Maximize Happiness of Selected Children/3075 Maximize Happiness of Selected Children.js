/**
 * @desc see:https://leetcode.com/problems/maximize-happiness-of-selected-children/description/
 */

/**
 * @param {number[]} happiness
 * @param {number} k
 * @return {number}
 */
function maximumHappinessSum(happiness, k) {
    happiness.sort((a, b)=>b - a);
    let ans = 0;
    for(let i = 0; i < k; ++i){
        const x = happiness[i] - i;
        ans += Math.max(x, 0);
    }
    return ans;
}
