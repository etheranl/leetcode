/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/description/
 */

function minOperations(nums) {
    let f = new Map();
    f.set(nums[0], 0);
    for(let i = 1; i < nums.length; i++){
        const x = nums[i];
        const g = new Map();
        for (const [pre, s] of f.entries()){
            let cur = Math.floor((x + pre - 1) / pre) * pre;
            while(cur <= 100){
                const val = s + (cur - x);
                const old = g.get(cur);
                if (old === undefined || old > val) {
                    g.set(cur, val);
                }
                cur += pre;
            }
        }
        f = g;
    }
    return Math.min(...f.values());
}
