/**
 * @desc see:https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/
 */

function minArrayLength(nums, k) {
    let [ans, y] = [
        1,
        nums[0]
    ];
    for (const x of nums.slice(1)){
        if (x === 0) {
            return 1;
        }
        if (x * y <= k) {
            y *= x;
        } else {
            y = x;
            ++ans;
        }
    }
    return ans;
}
