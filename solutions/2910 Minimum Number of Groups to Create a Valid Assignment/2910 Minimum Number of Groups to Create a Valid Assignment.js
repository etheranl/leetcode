/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/
 */

/**
 * @param {number[]} balls
 * @return {number}
 */
function minGroupsForValidAssignment(nums) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    for(let k = Math.min(...cnt.values());; --k){
        let ans = 0;
        for (const [_, v] of cnt){
            if ((v / k | 0) < v % k) {
                ans = 0;
                break;
            }
            ans += Math.ceil(v / (k + 1));
        }
        if (ans) {
            return ans;
        }
    }
}
