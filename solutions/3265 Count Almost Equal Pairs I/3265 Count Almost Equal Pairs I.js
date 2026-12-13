/**
 * @desc see:https://leetcode.com/problems/count-almost-equal-pairs-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countPairs(nums) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    const cnt = new Map();
    for (const x of nums){
        const vis = new Set();
        vis.add(x);
        const s = x.toString().split('');
        for(let j = 0; j < s.length; j++){
            for(let i = 0; i < j; i++){
                [s[i], s[j]] = [
                    s[j],
                    s[i]
                ];
                vis.add(+s.join(''));
                [s[i], s[j]] = [
                    s[j],
                    s[i]
                ];
            }
        }
        for (const y of vis){
            ans += cnt.get(y) || 0;
        }
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return ans;
}
